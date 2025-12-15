'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { sendFollowUpEmail } from '@/actions/emails';

export default function ComposeEmailPage() {
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(formData: FormData) {
        setIsLoading(true);
        setError(null);
        setSuccess(null);

        const result = await sendFollowUpEmail(formData);

        if (result?.error) {
            setError(result.error);
            setIsLoading(false);
        } else if (result?.success) {
            setSuccess(result.success);
            setTimeout(() => {
                router.push('/dashboard/emails');
            }, 2000);
        }
    }

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link
                    href="/dashboard/emails"
                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Compose Email</h1>
                    <p className="text-gray-500 mt-1">Send a follow-up email to all active members</p>
                </div>
            </div>

            {/* Form */}
            <Card>
                <CardHeader>
                    <CardTitle>Email Content</CardTitle>
                </CardHeader>
                <CardContent>
                    {error && (
                        <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="mb-6 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">
                            {success}
                        </div>
                    )}

                    <form action={handleSubmit} className="space-y-5">
                        <Input
                            id="subject"
                            name="subject"
                            label="Subject Line"
                            placeholder="Weekly Fellowship Update"
                            required
                        />
                        <Textarea
                            id="content"
                            name="content"
                            label="Email Content"
                            placeholder="Write your email content here... You can use {{first_name}} to personalize the greeting."
                            rows={12}
                            required
                        />
                        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                            <h4 className="font-medium text-indigo-900 mb-2">Available Variables</h4>
                            <ul className="text-sm text-indigo-700 space-y-1">
                                <li><code className="bg-indigo-100 px-1 rounded">{'{{first_name}}'}</code> - Member&apos;s first name</li>
                                <li><code className="bg-indigo-100 px-1 rounded">{'{{email}}'}</code> - Member&apos;s email address</li>
                            </ul>
                        </div>
                        <div className="flex items-center gap-3 pt-4">
                            <Button type="submit" size="lg" isLoading={isLoading}>
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                </svg>
                                Send to All Active Members
                            </Button>
                            <Link href="/dashboard/emails">
                                <Button type="button" variant="secondary" size="lg">
                                    Cancel
                                </Button>
                            </Link>
                        </div>
                    </form>
                </CardContent>
            </Card>

            {/* Tips */}
            <Card>
                <CardHeader>
                    <CardTitle>Email Tips</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3 text-gray-600">
                        <li className="flex items-start gap-3">
                            <svg className="w-5 h-5 text-emerald-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span>Keep subject lines clear and engaging (under 50 characters)</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <svg className="w-5 h-5 text-emerald-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span>Personalize with the member&apos;s first name for better engagement</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <svg className="w-5 h-5 text-emerald-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span>Include a clear call-to-action in your content</span>
                        </li>
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
}
