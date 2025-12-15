'use server';

import { createClient } from '@/lib/supabase/server';
import { sendBulkEmails } from '@/lib/email/resend';
import { revalidatePath } from 'next/cache';
import type { EmailLog } from '@/types/database';

export async function sendFollowUpEmail(formData: FormData) {
    const subject = formData.get('subject') as string;
    const content = formData.get('content') as string;

    if (!subject || !content) {
        return { error: 'Subject and content are required' };
    }

    const supabase = await createClient();

    // Get all active members
    const { data: members, error: fetchError } = await supabase
        .from('members')
        .select('email, first_name')
        .eq('status', 'active');

    if (fetchError) {
        return { error: fetchError.message };
    }

    if (!members || members.length === 0) {
        return { error: 'No active members to send emails to' };
    }

    // Send emails
    const results = await sendBulkEmails(members, subject, content);

    // Log the email
    await supabase.from('email_logs').insert({
        subject,
        content,
        recipients_count: results.sent,
    });

    revalidatePath('/dashboard/emails');

    if (results.failed > 0) {
        return {
            success: `Sent ${results.sent} emails. ${results.failed} failed.`,
            errors: results.errors,
        };
    }

    return { success: `Successfully sent emails to ${results.sent} members!` };
}

export async function getEmailLogs() {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('email_logs')
        .select('*')
        .order('sent_at', { ascending: false })
        .limit(50);

    if (error) {
        throw new Error(error.message);
    }

    return data as EmailLog[];
}

export async function getEmailStats() {
    const supabase = await createClient();

    const { count: totalEmails } = await supabase
        .from('email_logs')
        .select('*', { count: 'exact', head: true });

    const { data: recentEmails } = await supabase
        .from('email_logs')
        .select('recipients_count')
        .order('sent_at', { ascending: false })
        .limit(10);

    const totalRecipients = recentEmails?.reduce(
        (sum, log) => sum + log.recipients_count,
        0
    ) || 0;

    return {
        totalEmailsSent: totalEmails || 0,
        recentRecipients: totalRecipients,
    };
}
