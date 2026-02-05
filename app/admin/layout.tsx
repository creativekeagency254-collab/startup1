'use client';

import { Sidebar } from '@/components/shared/Sidebar';
import { Topbar } from '@/components/shared/Topbar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
            {/* Admin Sidebar */}
            <Sidebar />

            <div className="flex-1 flex flex-col overflow-hidden">
                <Topbar />

                <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 p-4 md:p-8">
                    <div className="max-w-7xl mx-auto dark:text-gray-100">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
