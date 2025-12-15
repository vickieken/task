import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CSVUpload } from '@/components/csv-upload';

export default function ImportMembersPage() {
    return (
        <div className="max-w-2xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link
                    href="/dashboard/members"
                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Import Members</h1>
                    <p className="text-gray-500 mt-1">Bulk import members from a CSV file</p>
                </div>
            </div>

            {/* Instructions */}
            <Card>
                <CardHeader>
                    <CardTitle>CSV Format Requirements</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-gray-600 mb-4">
                        Your CSV file must include the following columns:
                    </p>
                    <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm">
                        <p className="text-gray-500">email,first_name</p>
                        <p className="text-gray-700">john@example.com,John</p>
                        <p className="text-gray-700">jane@example.com,Jane</p>
                    </div>
                    <p className="text-sm text-gray-500 mt-4">
                        Note: Duplicate emails will be skipped during import.
                    </p>
                </CardContent>
            </Card>

            {/* Upload */}
            <Card>
                <CardHeader>
                    <CardTitle>Upload CSV File</CardTitle>
                </CardHeader>
                <CardContent>
                    <CSVUpload />
                </CardContent>
            </Card>
        </div>
    );
}
