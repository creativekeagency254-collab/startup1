'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Filter, Download, ArrowUpRight, ArrowDownLeft, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AdminEscrow() {
    const transactions = [
        { id: 'TX-9981', type: 'Deposit', project: 'E-commerce App', amount: 'Ksh 450,000', from: 'Client #42', to: 'Escrow Vault', date: 'Oct 24, 2026', status: 'Secured' },
        { id: 'TX-9982', type: 'Release', project: 'Website Redesign', amount: 'Ksh 50,000', from: 'Escrow Vault', to: 'Dev #99 (Alice)', date: 'Oct 23, 2026', status: 'Released' },
        { id: 'TX-9983', type: 'Fee', project: 'Website Redesign', amount: 'Ksh 2,500', from: 'Escrow Vault', to: 'Platform Revenue', date: 'Oct 23, 2026', status: 'Captured' },
        { id: 'TX-9984', type: 'Deposit', project: 'Mobile Game Assets', amount: 'Ksh 120,000', from: 'Client #88', to: 'Escrow Vault', date: 'Oct 22, 2026', status: 'Secured' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Escrow Ledger</h1>
                    <p className="text-gray-500">Immutable record of all financial movements on the platform.</p>
                </div>
                <Button variant="outline" className="gap-2">
                    <Download className="h-4 w-4" /> Export CSV
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Held in Escrow</CardTitle>
                        <Lock className="h-4 w-4 text-emerald-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-emerald-600">Ksh 12,450,000</div>
                        <p className="text-xs text-gray-500">Across 45 active projects</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Platform Fees (MTD)</CardTitle>
                        <ArrowUpRight className="h-4 w-4 text-blue-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-600">Ksh 845,200</div>
                        <p className="text-xs text-gray-500">+12% vs last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Payouts Released</CardTitle>
                        <ArrowDownLeft className="h-4 w-4 text-purple-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-purple-600">Ksh 3,200,000</div>
                        <p className="text-xs text-gray-500">Last 30 days</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div className="relative w-full max-w-sm">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                            <Input type="search" placeholder="Search transaction ID..." className="pl-9" />
                        </div>
                        <Button variant="outline" size="sm" className="gap-2">
                            <Filter className="h-4 w-4" /> Filter
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-500 font-medium">
                            <tr>
                                <th className="p-4 rounded-tl-lg">ID</th>
                                <th className="p-4">Type</th>
                                <th className="p-4">Project</th>
                                <th className="p-4">Amount</th>
                                <th className="p-4">Flow</th>
                                <th className="p-4">Date</th>
                                <th className="p-4 rounded-tr-lg">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {transactions.map((tx) => (
                                <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="p-4 font-mono text-xs text-gray-500">{tx.id}</td>
                                    <td className="p-4">
                                        <Badge variant="outline" className={
                                            tx.type === 'Deposit' ? 'text-blue-600 bg-blue-50 border-blue-200' :
                                                tx.type === 'Release' ? 'text-green-600 bg-green-50 border-green-200' :
                                                    'text-gray-600 bg-gray-50 border-gray-200'
                                        }>{tx.type}</Badge>
                                    </td>
                                    <td className="p-4 font-medium text-gray-900">{tx.project}</td>
                                    <td className="p-4 font-bold">{tx.amount}</td>
                                    <td className="p-4 text-xs text-gray-500">
                                        {tx.from} <span className="text-gray-300 mx-1">→</span> {tx.to}
                                    </td>
                                    <td className="p-4 text-gray-500">{tx.date}</td>
                                    <td className="p-4">
                                        <Badge variant="success" className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 border-emerald-200">
                                            {tx.status}
                                        </Badge>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </CardContent>
            </Card>
        </div>
    );
}
