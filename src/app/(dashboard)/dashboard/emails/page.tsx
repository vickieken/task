import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getEmailLogs } from '@/actions/emails';

export default async function EmailsPage() {
    const emailLogs = await getEmailLogs();

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Emails</h1>
                    <p className="text-gray-500 mt-1">View sent emails and compose new ones</p>
                </div>
                <Link href="/dashboard/emails/compose">
                    <Button>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Compose Email
                    </Button>
                </Link>
            </div>

            {/* Email History */}
            <Card>
                <CardHeader>
                    <CardTitle>Email History</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    {emailLogs.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-medium text-gray-900 mb-1">No emails sent yet</h3>
                            <p className="text-gray-500 mb-4">Compose your first email to get started.</p>
                            <Link href="/dashboard/emails/compose">
                                <Button>Compose Email</Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="divide-y divide-gray-50">
                            {emailLogs.map((log) => (
                                <div key={log.id} className="p-4 hover:bg-gray-50 transition-colors">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <h4 className="font-medium text-gray-900">{log.subject}</h4>
                                            <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                                                {log.content.replace(/<[^>]*>/g, '').substring(0, 150)}...
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-3 ml-4">
                                            <Badge variant="info">
                                                {log.recipients_count} recipients
                                            </Badge>
                                            <span className="text-sm text-gray-400">
                                                {new Date(log.sent_at).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
