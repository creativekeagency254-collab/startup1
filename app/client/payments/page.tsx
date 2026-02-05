'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Download, Search, Filter, CreditCard, ArrowUpRight, FileText } from 'lucide-react';

export default function ClientPayments() {
    const transactions = [
        { id: 'INV-001', date: 'Oct 24, 2026', description: 'Escrow Deposit: E-commerce App', amount: 'Ksh 450,000', status: 'Held in Escrow', method: 'Visa •••• 4242' },
        { id: 'INV-002', date: 'Oct 10, 2026', description: 'Milestone Release: UI Design', amount: 'Ksh 50,000', status: 'Paid', method: 'Mastercard •••• 8888' },
        { id: 'INV-003', date: 'Sep 28, 2026', description: 'Project Fee: Mobile App', amount: 'Ksh 5,000', status: 'Paid', method: 'Visa •••• 4242' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Payments & Invoices</h1>
                    <p className="text-gray-500">View transaction history and manage payment methods.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2">
                        <Download className="h-4 w-4" /> Download All
                    </Button>
                    <Button className="gap-2">
                        <CreditCard className="h-4 w-4" /> Manage Methods
                    </Button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
                        <ArrowUpRight className="h-4 w-4 text-gray-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Ksh 2.4M</div>
                        <p className="text-xs text-gray-500">+12% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">In Escrow</CardTitle>
                        <CreditCard className="h-4 w-4 text-emerald-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-emerald-600">Ksh 450,000</div>
                        <p className="text-xs text-emerald-600/80">Secured for active projects</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Outstanding Invoices</CardTitle>
                        <FileText className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-orange-600">0</div>
                        <p className="text-xs text-gray-500">All caught up!</p>
                    </CardContent>
                </Card>
            </div>

            {/* Transaction Table */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>Transaction History</CardTitle>
                            <CardDescription>Recent payments and escrow movements.</CardDescription>
                        </div>
                        <div className="flex gap-2">
                            <div className="relative w-full max-w-sm">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                                <Input type="search" placeholder="Search invoices..." className="pl-9 w-[200px]" />
                            </div>
                            <Button variant="outline" size="icon">
                                <Filter className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-500 font-medium">
                                <tr>
                                    <th className="p-4">Invoice ID</th>
                                    <th className="p-4">Date</th>
                                    <th className="p-4">Description</th>
                                    <th className="p-4">Amount</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {transactions.map((tx) => (
                                    <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="p-4 font-medium text-gray-900">{tx.id}</td>
                                        <td className="p-4 text-gray-500">{tx.date}</td>
                                        <td className="p-4 text-gray-900">
                                            <div className="flex flex-col">
                                                <span>{tx.description}</span>
                                                <span className="text-xs text-gray-400">{tx.method}</span>
                                            </div>
                                        </td>
                                        <td className="p-4 font-bold">{tx.amount}</td>
                                        <td className="p-4">
                                            <Badge variant={tx.status === 'Paid' ? 'success' : 'default'} className={tx.status === 'Held in Escrow' ? 'bg-blue-100 text-blue-700 hover:bg-blue-200 border-blue-200' : ''}>
                                                {tx.status}
                                            </Badge>
                                        </td>
                                        <td className="p-4 text-right">
                                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                                <Download className="h-4 w-4 text-gray-400" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
