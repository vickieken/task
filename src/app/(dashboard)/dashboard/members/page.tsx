import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MemberTable } from '@/components/member-table';
import { getMembers } from '@/actions/members';

interface MembersPageProps {
    searchParams: Promise<{ status?: string; q?: string }>;
}

export default async function MembersPage({ searchParams }: MembersPageProps) {
    const params = await searchParams;
    const members = await getMembers(params.q, params.status);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Members</h1>
                    <p className="text-gray-500 mt-1">Manage your fellowship members</p>
                </div>
                <div className="flex items-center gap-3">
                    <Link href="/dashboard/members/import">
                        <Button variant="secondary">
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                            Import CSV
                        </Button>
                    </Link>
                    <Link href="/dashboard/members/add">
                        <Button>
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            Add Member
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-4">
                <form className="flex-1 max-w-md">
                    <div className="relative">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="search"
                            name="q"
                            placeholder="Search members..."
                            defaultValue={params.q}
                            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        />
                    </div>
                </form>
                <div className="flex items-center gap-2">
                    <Link
                        href="/dashboard/members"
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${!params.status || params.status === 'all'
                                ? 'bg-indigo-100 text-indigo-700'
                                : 'text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        All
                    </Link>
                    <Link
                        href="/dashboard/members?status=active"
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${params.status === 'active'
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        Active
                    </Link>
                    <Link
                        href="/dashboard/members?status=unsubscribed"
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${params.status === 'unsubscribed'
                                ? 'bg-amber-100 text-amber-700'
                                : 'text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        Unsubscribed
                    </Link>
                </div>
            </div>

            {/* Members Table */}
            <Card>
                <CardHeader>
                    <CardTitle>All Members ({members.length})</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <MemberTable members={members} />
                </CardContent>
            </Card>
        </div>
    );
}
