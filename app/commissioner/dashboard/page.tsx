'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Users, TrendingUp, Copy, CheckCircle2, DollarSign, ArrowUpRight, Share2, User } from 'lucide-react';
import { KPICard } from '@/components/dashboard/KPICard';
import React, { useState } from 'react';
import ShareProfileModal from '@/components/shared/ShareProfileModal';
import AddClientModal from '@/components/dashboard/AddClientModal';
import Link from 'next/link';

export default function CommissionerDashboard() {
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);
    const [isAddClientModalOpen, setIsAddClientModalOpen] = useState(false);
    const mockCommId = "comm_12345";
    const referralLink = "https://ultra.market/join?ref=COM-12345";

    const copyLink = () => {
        navigator.clipboard.writeText(referralLink);
        // show toast
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Partner Dashboard</h1>
                    <p className="text-gray-500">Track your commissions and manage your sales team.</p>
                </div>
                <div className="flex items-center gap-4">
                    <Button variant="premium-3d" className="h-12 px-6 gap-2" onClick={() => setIsShareModalOpen(true)}>
                        <Share2 className="h-4 w-4" />
                        Share Profile
                    </Button>
                    <Link href="/commissioner/profile">
                        <Button variant="outline" className="h-12 px-6 gap-2 rounded-xl">
                            <User className="h-4 w-4" />
                            Manage Profile
                        </Button>
                    </Link>
                    <Button
                        variant="premium-3d"
                        className="h-12 px-8 bg-purple-600 border-purple-400"
                        onClick={() => setIsAddClientModalOpen(true)}
                    >
                        + Register Lead
                    </Button>
                </div>
            </div>

            <ShareProfileModal
                isOpen={isShareModalOpen}
                onClose={() => setIsShareModalOpen(false)}
                profileName="Commissioner"
                profileId={mockCommId}
                referralCode="COM-12345"
            />

            <AddClientModal
                isOpen={isAddClientModalOpen}
                onClose={() => setIsAddClientModalOpen(false)}
            />

            {/* Referral Link Card */}
            <Card className="bg-purple-50 border-purple-100">
                <CardContent className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center text-purple-600 shadow-sm">
                            <TrendingUp className="h-5 w-5" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-purple-900">Your Unique Referral Link</h3>
                            <p className="text-sm text-purple-700">Share this link to earn 20-35% lifetime commission.</p>
                        </div>
                    </div>
                    <div className="flex w-full sm:w-auto items-center gap-2 bg-white p-1.5 rounded-md border border-purple-100">
                        <code className="text-xs sm:text-sm px-2 text-gray-600 truncate max-w-[200px]">{referralLink}</code>
                        <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => setIsShareModalOpen(true)}>
                            <Share2 className="h-3 w-3 text-purple-600" />
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* KPIs */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <KPICard
                    title="Total Earnings"
                    value="Ksh 150,000"
                    icon={DollarSign}
                    trend="+12%"
                    trendUp={true}
                    description="this month"
                />
                <KPICard
                    title="Active Referrals"
                    value="24"
                    icon={Users}
                    trend="+3"
                    trendUp={true}
                    description="new clients"
                />
                <KPICard
                    title="Conversion Rate"
                    value="18%"
                    icon={TrendingUp}
                    trend="-2%"
                    trendUp={false}
                    description="vs last month"
                />
                <KPICard
                    title="Pending Payout"
                    value="Ksh 45,000"
                    icon={CheckCircle2}
                    description="Clears on Friday"
                />
            </div>

            {/* Recent Leads Table */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Leads & Commissions</CardTitle>
                    <CardDescription>Real-time tracking of your referral activity.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-center justify-between border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-500">
                                        CL
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">New Client Signup</p>
                                        <p className="text-sm text-gray-500">via Direct Link • 2 hours ago</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-medium text-green-600">+ Ksh 2,500</p>
                                    <Badge variant="success" className="bg-green-100 text-green-700">Verified</Badge>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
