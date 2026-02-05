'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Filter, Phone, Mail, MoreHorizontal } from 'lucide-react';

export default function CommissionerLeads() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Leads CRM</h1>
                    <p className="text-gray-500">Track and manage your referred clients.</p>
                </div>
                <Button>+ Add Manual Lead</Button>
            </div>

            <div className="flex items-center gap-4 bg-white p-4 rounded-card border shadow-sm">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
                    <Input placeholder="Search name, company..." className="pl-9" />
                </div>
                <Button variant="outline" className="gap-2">
                    <Filter className="h-4 w-4" />
                    Status
                </Button>
            </div>

            <Card>
                <CardContent className="p-0">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 border-b border-gray-100 text-gray-500">
                            <tr>
                                <th className="p-4 font-medium">Lead Name</th>
                                <th className="p-4 font-medium">Company</th>
                                <th className="p-4 font-medium">Status</th>
                                <th className="p-4 font-medium">Est. Value</th>
                                <th className="p-4 font-medium">Last Contact</th>
                                <th className="p-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            <tr className="hover:bg-gray-50/50">
                                <td className="p-4 font-medium text-gray-900">John Smith</td>
                                <td className="p-4 text-gray-600">TechCorp Ltd</td>
                                <td className="p-4"><Badge variant="success">Signed</Badge></td>
                                <td className="p-4">Ksh 450,000</td>
                                <td className="p-4 text-gray-500">2 days ago</td>
                                <td className="p-4 text-right">
                                    <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50/50">
                                <td className="p-4 font-medium text-gray-900">Sarah Jones</td>
                                <td className="p-4 text-gray-600">Bakery Fresh</td>
                                <td className="p-4"><Badge variant="warning">Negotiating</Badge></td>
                                <td className="p-4">Ksh 80,000</td>
                                <td className="p-4 text-gray-500">Today</td>
                                <td className="p-4 text-right">
                                    <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50/50">
                                <td className="p-4 font-medium text-gray-900">Dr. K. Kamau</td>
                                <td className="p-4 text-gray-600">City Hospital</td>
                                <td className="p-4"><Badge variant="default">New</Badge></td>
                                <td className="p-4">Ksh 1.2M</td>
                                <td className="p-4 text-gray-500">1 hour ago</td>
                                <td className="p-4 text-right">
                                    <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </CardContent>
            </Card>
        </div>
    );
}
