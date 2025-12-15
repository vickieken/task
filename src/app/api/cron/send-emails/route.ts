import { createClient } from '@/lib/supabase/server';
import { sendBulkEmails } from '@/lib/email/resend';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    // Verify the cron secret
    const authHeader = request.headers.get('authorization');
    const cronSecret = process.env.CRON_SECRET;

    if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
        return NextResponse.json(
            { error: 'Unauthorized' },
            { status: 401 }
        );
    }

    try {
        const supabase = await createClient();

        // Get all active members
        const { data: members, error: fetchError } = await supabase
            .from('members')
            .select('email, first_name')
            .eq('status', 'active');

        if (fetchError) {
            console.error('Failed to fetch members:', fetchError);
            return NextResponse.json(
                { error: 'Failed to fetch members' },
                { status: 500 }
            );
        }

        if (!members || members.length === 0) {
            return NextResponse.json({
                message: 'No active members to send emails to',
                sent: 0,
            });
        }

        // Default follow-up email content
        const subject = 'Weekly Fellowship Update';
        const content = `
      <h2>Hello {{first_name}}! 👋</h2>
      <p>We hope this message finds you well!</p>
      <p>Here's your weekly fellowship update. We're excited to share what's happening in our community.</p>
      <p>Stay connected and keep growing!</p>
      <br/>
      <p>Warm regards,<br/>The Fellowship Team</p>
    `;

        // Send emails
        const results = await sendBulkEmails(members, subject, content);

        // Log the email
        await supabase.from('email_logs').insert({
            subject,
            content,
            recipients_count: results.sent,
        });

        return NextResponse.json({
            message: 'Scheduled emails sent successfully',
            sent: results.sent,
            failed: results.failed,
        });
    } catch (error) {
        console.error('Cron email error:', error);
        return NextResponse.json(
            { error: 'Failed to send scheduled emails' },
            { status: 500 }
        );
    }
}

// Also support POST for flexibility
export async function POST(request: Request) {
    return GET(request);
}
