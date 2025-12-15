import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { email } = await request.json();

        if (!email) {
            return NextResponse.json(
                { error: 'Email is required' },
                { status: 400 }
            );
        }

        const supabase = await createClient();

        const { error } = await supabase
            .from('members')
            .update({ status: 'unsubscribed' })
            .eq('email', email.toLowerCase().trim());

        if (error) {
            console.error('Unsubscribe error:', error);
            return NextResponse.json(
                { error: 'Failed to unsubscribe' },
                { status: 500 }
            );
        }

        return NextResponse.json({
            message: 'You have been successfully unsubscribed from our emails.',
        });
    } catch (error) {
        console.error('Unsubscribe exception:', error);
        return NextResponse.json(
            { error: 'An error occurred' },
            { status: 500 }
        );
    }
}
