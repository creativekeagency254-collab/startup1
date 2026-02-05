'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Briefcase, DollarSign, Star, Clock, MapPin, Search, Share2 } from 'lucide-react';
import { KPICard } from '@/components/dashboard/KPICard';
import { Input } from '@/components/ui/input';
import React, { useState } from 'react';
import ShareProfileModal from '@/components/shared/ShareProfileModal';
import AddClientModal from '@/components/dashboard/AddClientModal';
import Link from 'next/link';

export default function DeveloperDashboard() {
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);
    const [isAddClientModalOpen, setIsAddClientModalOpen] = useState(false);
    const mockDevId = "dev_12345";
    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Developer Workspace</h1>
                    <p className="text-gray-500">Find new work and manage your active contracts.</p>
                </div>
                <div className="flex items-center gap-4">
                    <Button variant="premium-3d" className="h-12 px-6 gap-2" onClick={() => setIsShareModalOpen(true)}>
                        <Share2 className="h-4 w-4" />
                        Share Portfolio
                    </Button>
                    <Button variant="premium-3d" className="h-12 px-6 bg-green-600 border-green-400" onClick={() => setIsAddClientModalOpen(true)}>
                        + Add Client
                    </Button>
                    <Link href="/developer/profile">
                        <Button variant="outline" className="h-12 rounded-xl">Update Profile</Button>
                    </Link>
                </div>
            </div>

            <ShareProfileModal
                isOpen={isShareModalOpen}
                onClose={() => setIsShareModalOpen(false)}
                profileName="Developer"
                profileId={mockDevId}
            />

            <AddClientModal
                isOpen={isAddClientModalOpen}
                onClose={() => setIsAddClientModalOpen(false)}
            />

            {/* KPIs */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <KPICard
                    title="Active Jobs"
                    value="2"
                    icon={Briefcase}
                    description="In progress"
                />
                <KPICard
                    title="Earned this Month"
                    value="Ksh 85,000"
                    icon={DollarSign}
                    trend="+15%"
                    trendUp={true}
                />
                <KPICard
                    title="Job Success"
                    value="100%"
                    icon={Star}
                    description="Top Rated"
                />
                <KPICard
                    title="Proposals sent"
                    value="5"
                    icon={Clock}
                    description="2 viewed"
                />
            </div>

            {/* Job Search & List */}
            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Job Feed */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="relative">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input placeholder="Search for jobs (e.g. React, Flutter, Python)..." className="pl-10 py-6 text-base" />
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-semibold text-gray-900">Recommended for you</h3>
                        {[1, 2, 3].map((i) => (
                            <Card key={i} className="hover:border-green-200 transition-colors cursor-pointer">
                                <CardContent className="p-6">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h4 className="font-bold text-lg text-blue-600 hover:underline">E-commerce Mobile App Development</h4>
                                            <p className="text-sm text-gray-500 mt-1">Posted 2 hours ago</p>
                                        </div>
                                        <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
                                            <span className="text-xs font-bold text-gray-500">AC</span>
                                        </div>
                                    </div>

                                    <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                                        We are looking for an experienced React Native developer to build a grocery delivery app.
                                        Needs integration with M-Pesa and Google Maps...
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        <Badge variant="default">React Native</Badge>
                                        <Badge variant="default">TypeScript</Badge>
                                        <Badge variant="default">Redux</Badge>
                                    </div>

                                    <div className="flex items-center justify-between text-sm text-gray-500 border-t border-gray-100 pt-4">
                                        <div className="flex items-center gap-4">
                                            <span className="flex items-center gap-1"><DollarSign className="h-3 w-3" /> Ksh 80k - 150k</span>
                                            <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> Remote</span>
                                        </div>
                                        <span className="text-green-600 font-medium">Verified Client</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Sidebar Widgets */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Profile Completeness</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span>85% Complete</span>
                                    <span className="text-green-600 font-medium">+5%</span>
                                </div>
                                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                                    <div className="bg-green-500 h-full w-[85%]" />
                                </div>
                                <p className="text-xs text-gray-500 mt-2">Add a portfolio item to reach 90%</p>
                                <Link href="/developer/profile">
                                    <Button variant="outline" size="sm" className="w-full mt-2">Edit Profile</Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
