'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Users, UserPlus, Copy, Share2, TrendingUp, ShieldCheck } from 'lucide-react';

export default function CommissionerTeam() {
    const teamMembers = [
        { name: 'Sarah Jones', role: 'Senior Agent', joined: 'Oct 2025', sales: 'Ksh 1.2M', commission: 'Ksh 120k', status: 'Active' },
        { name: 'David Kim', role: 'Agent', joined: 'Jan 2026', sales: 'Ksh 450k', commission: 'Ksh 45k', status: 'Active' },
        { name: 'Emily Chen', role: 'Junior Agent', joined: 'Mar 2026', sales: 'Ksh 80k', commission: 'Ksh 8k', status: 'Onboarding' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">My Team</h1>
                    <p className="text-gray-500">Manage your downline and track team performance.</p>
                </div>
                <Button className="gap-2">
                    <UserPlus className="h-4 w-4" /> Invite Agent
                </Button>
            </div>

            {/* Invite & Stats */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="md:col-span-2 bg-gradient-to-r from-blue-600 to-indigo-700 text-white border-0">
                    <CardHeader>
                        <CardTitle className="text-white">Grow Your Network</CardTitle>
                        <CardDescription className="text-blue-100">
                            Earn 5% override commission on every deal closed by agents you refer.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex gap-2 max-w-md bg-white/10 p-1.5 rounded-lg backdrop-blur-sm border border-white/20">
                            <Input
                                readOnly
                                value="https://platform.com/join?ref=YOUR_ID"
                                className="bg-transparent border-0 text-white placeholder-blue-200 focus-visible:ring-0"
                            />
                            <Button variant="secondary" size="sm" className="shrink-0 gap-2">
                                <Copy className="h-3 w-3" /> Copy
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500">Team Override Earnings</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-gray-900">Ksh 18,450</div>
                        <div className="flex items-center gap-2 mt-1 text-sm text-green-600">
                            <TrendingUp className="h-4 w-4" />
                            <span>+15% this month</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Team List */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-gray-500" />
                        Active Agents (3)
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {teamMembers.map((member, i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors">
                                <div className="flex items-center gap-4">
                                    <Avatar>
                                        <AvatarFallback>{member.name.substring(0, 2)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 text-sm">{member.name}</h4>
                                        <div className="flex items-center gap-2 text-xs text-gray-500">
                                            <span>Joined {member.joined}</span>
                                            <span>•</span>
                                            <span>{member.role}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="hidden md:flex items-center gap-8 text-sm">
                                    <div>
                                        <p className="text-gray-500 text-xs">Total Sales</p>
                                        <p className="font-medium text-gray-900">{member.sales}</p>
                                    </div>
                                    <div>
                                        <p className="text-gray-500 text-xs">Your Override</p>
                                        <p className="font-medium text-green-600">{member.commission}</p>
                                    </div>
                                    <Badge variant={member.status === 'Active' ? 'success' : 'default'}>
                                        {member.status}
                                    </Badge>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
