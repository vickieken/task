'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import type { Member, MemberStatus } from '@/types/database';

export async function getMembers(searchQuery?: string, statusFilter?: string) {
    const supabase = await createClient();

    let query = supabase
        .from('members')
        .select('*')
        .order('created_at', { ascending: false });

    if (searchQuery) {
        query = query.or(`email.ilike.%${searchQuery}%,first_name.ilike.%${searchQuery}%`);
    }

    if (statusFilter && statusFilter !== 'all') {
        query = query.eq('status', statusFilter as MemberStatus);
    }

    const { data, error } = await query;

    if (error) {
        throw new Error(error.message);
    }

    return data as Member[];
}

export async function getMember(id: string) {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('members')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        throw new Error(error.message);
    }

    return data as Member;
}

export async function addMember(formData: FormData) {
    const email = formData.get('email') as string;
    const first_name = formData.get('first_name') as string;

    const supabase = await createClient();

    const { error } = await supabase.from('members').insert({
        email: email.toLowerCase().trim(),
        first_name: first_name.trim(),
        status: 'active' as MemberStatus,
    });

    if (error) {
        if (error.code === '23505') {
            return { error: 'A member with this email already exists.' };
        }
        return { error: error.message };
    }

    revalidatePath('/dashboard/members');
    return { success: 'Member added successfully!' };
}

export async function updateMember(id: string, formData: FormData) {
    const email = formData.get('email') as string;
    const first_name = formData.get('first_name') as string;
    const status = formData.get('status') as 'active' | 'unsubscribed';

    const supabase = await createClient();

    const { error } = await supabase
        .from('members')
        .update({
            email: email.toLowerCase().trim(),
            first_name: first_name.trim(),
            status,
        })
        .eq('id', id);

    if (error) {
        return { error: error.message };
    }

    revalidatePath('/dashboard/members');
    return { success: 'Member updated successfully!' };
}

export async function deleteMember(id: string) {
    const supabase = await createClient();

    const { error } = await supabase.from('members').delete().eq('id', id);

    if (error) {
        return { error: error.message };
    }

    revalidatePath('/dashboard/members');
    return { success: 'Member deleted successfully!' };
}

export async function importMembers(
    members: { email: string; first_name: string }[]
) {
    const supabase = await createClient();

    const membersToInsert = members.map((m) => ({
        email: m.email.toLowerCase().trim(),
        first_name: m.first_name.trim(),
        status: 'active' as const,
    }));

    const { data, error } = await supabase
        .from('members')
        .upsert(membersToInsert, { onConflict: 'email', ignoreDuplicates: true })
        .select();

    if (error) {
        return { error: error.message };
    }

    revalidatePath('/dashboard/members');
    return {
        success: `Successfully imported ${data?.length || 0} members!`,
        count: data?.length || 0
    };
}

export async function getMemberStats() {
    const supabase = await createClient();

    const { count: totalCount } = await supabase
        .from('members')
        .select('*', { count: 'exact', head: true });

    const { count: activeCount } = await supabase
        .from('members')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'active');

    const { count: unsubscribedCount } = await supabase
        .from('members')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'unsubscribed');

    return {
        total: totalCount || 0,
        active: activeCount || 0,
        unsubscribed: unsubscribedCount || 0,
    };
}

export async function unsubscribeMember(email: string) {
    const supabase = await createClient();

    const { error } = await supabase
        .from('members')
        .update({ status: 'unsubscribed' as MemberStatus })
        .eq('email', email.toLowerCase().trim());

    if (error) {
        return { error: error.message };
    }

    return { success: 'Successfully unsubscribed.' };
}
