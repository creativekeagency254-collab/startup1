'use client';

import ProfileBuilder from '@/components/profile/ProfileBuilder';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CommissionerProfilePage() {
    return (
        <div className="max-w-[1200px] mx-auto py-10 px-6 space-y-8">
            <Link href="/commissioner/dashboard">
                <Button variant="ghost" className="gap-2 text-gray-500 font-bold hover:text-black hover:bg-gray-100 rounded-xl px-4">
                    <ArrowLeft className="h-4 w-4" />
                    Back to Dashboard
                </Button>
            </Link>

            <ProfileBuilder />
        </div>
    );
}
