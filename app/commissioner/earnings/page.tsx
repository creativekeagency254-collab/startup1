'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { KPICard } from '@/components/dashboard/KPICard';
import { DollarSign, ArrowUpRight, ArrowDownLeft, Download, Calendar } from 'lucide-react';

export default function CommissionerEarnings() {
    const transactions = [
        { id: 1, type: 'Commission', client: 'TechCorp Ltd', amount: 2500, date: 'Oct 24, 2026', status: 'Paid' },
        { id: 2, type: 'Commission', client: 'Bakery Fresh', amount: 800, date: 'Oct 22, 2026', status: 'Pending' },
        { id: 3, type: 'Bonus', client: 'Performance Q3', amount: 5000, date: 'Oct 15, 2026', status: 'Paid' },
        { id: 4, type: 'Commission', client: 'City Hospital', amount: 12000, date: 'Oct 10, 2026', status: 'Paid' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Earnings & Payouts</h1>
                    <p className="text-gray-500">Track your commissions and manage withdrawals.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2">
                        <Download className="h-4 w-4" /> Export Report
                    </Button>
                    <Button className="gap-2 bg-green-600 hover:bg-green-700">
                        <ArrowUpRight className="h-4 w-4" /> Request Payout
                    </Button>
                </div>
            </div>

            {/* Financial Overview */}
            <div className="grid gap-4 md:grid-cols-3">
                <div className="md:col-span-2">
                    <Card className="h-full bg-gradient-to-br from-gray-900 to-gray-800 text-white border-0 shadow-lg">
                        <CardContent className="p-8 flex flex-col justify-between h-full">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-gray-400 font-medium mb-1">Available Balance</p>
                                    <h2 className="text-4xl font-bold tracking-tight">Ksh 45,500.00</h2>
                                </div>
                                <div className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center">
                                    <DollarSign className="h-6 w-6 text-white" />
                                </div>
                            </div>

                            <div className="mt-8 space-y-4">
                                <div className="flex justify-between items-center text-sm border-t border-white/10 pt-4">
                                    <span className="text-gray-400">Next Auto-Payout</span>
                                    <span className="font-medium">Friday, Oct 28</span>
                                </div>
                                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                                    <div className="bg-green-400 h-full w-[65%]" />
                                </div>
                                <p className="text-xs text-gray-400">65% of monthly goal reached</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4">
                    <KPICard
                        title="Total Earnings"
                        value="Ksh 850k"
                        icon={TrendingUp}
                        trend="+24%"
                        trendUp={true}
                        description="Lifetime"
                        className="bg-white"
                    />
                    <KPICard
                        title="Pending Clearance"
                        value="Ksh 12,800"
                        icon={Clock}
                        description="Available in 3 days"
                        className="bg-white"
                    />
                </div>
            </div>

            {/* Transaction History */}
            <Card>
                <CardHeader>
                    <CardTitle>Transaction History</CardTitle>
                    <CardDescription>Recent commissions and payouts.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {transactions.map((tx) => (
                            <div key={tx.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className={`h-10 w-10 rounded-full flex items-center justify-center ${tx.type === 'Commission' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'
                                        }`}>
                                        {tx.type === 'Commission' ? <Users className="h-5 w-5" /> : <Star className="h-5 w-5" />}
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">{tx.type} - {tx.client}</p>
                                        <p className="text-sm text-gray-500">{tx.date}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-gray-900">+ Ksh {tx.amount.toLocaleString()}</p>
                                    <Badge variant={tx.status === 'Paid' ? 'success' : 'warning'} className="mt-1">
                                        {tx.status}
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

// Icons needed for this file but not imported in the top block for brevity in tool call (added here for correctness)
import { Users, TrendingUp, Clock, Star } from 'lucide-react';
