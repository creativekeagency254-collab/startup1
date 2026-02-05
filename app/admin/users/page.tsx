'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Search, Filter, MoreHorizontal, UserX, Shield, LogIn } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function AdminUsers() {
    const users = [
        { id: 1, name: 'Alice CEO', email: 'alice@acme.com', role: 'Client', status: 'Active', joined: 'Oct 10, 2025' },
        { id: 2, name: 'Bob Developer', email: 'bob@code.com', role: 'Developer', status: 'Verified', joined: 'Sep 12, 2025' },
        { id: 3, name: 'John Agent', email: 'john@sales.com', role: 'Commissioner', status: 'Active', joined: 'Nov 01, 2025' },
        { id: 4, name: 'Malicious User', email: 'hack@bad.com', role: 'Developer', status: 'Suspended', joined: 'Yesterday' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">User Management</h1>
                    <p className="text-gray-500">Manage access, permissions, and account status.</p>
                </div>
                <div className="flex gap-2">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                        <Input type="search" placeholder="Search users..." className="pl-9 w-[200px] lg:w-[300px]" />
                    </div>
                    <Button variant="outline">
                        <Filter className="h-4 w-4 mr-2" /> Filter
                    </Button>
                </div>
            </div>

            <Card>
                <CardContent className="p-0">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
                            <tr>
                                <th className="p-4 pl-6">User</th>
                                <th className="p-4">Role</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Joined</th>
                                <th className="p-4 text-right pr-6">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {users.map((user) => (
                                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="p-4 pl-6">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-8 w-8">
                                                <AvatarFallback>{user.name.substring(0, 2)}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-medium text-gray-900">{user.name}</p>
                                                <p className="text-xs text-gray-500">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <Badge variant="outline" className={`
                                      ${user.role === 'Client' ? 'text-blue-600 border-blue-200 bg-blue-50' : ''}
                                      ${user.role === 'Developer' ? 'text-green-600 border-green-200 bg-green-50' : ''}
                                      ${user.role === 'Commissioner' ? 'text-purple-600 border-purple-200 bg-purple-50' : ''}
                                  `}>
                                            {user.role}
                                        </Badge>
                                    </td>
                                    <td className="p-4">
                                        <Badge variant={user.status === 'Suspended' ? 'destructive' : 'default'} className={user.status === 'Verified' ? 'bg-cyan-100 text-cyan-700 hover:bg-cyan-200' : ''}>
                                            {user.status}
                                        </Badge>
                                    </td>
                                    <td className="p-4 text-gray-500">{user.joined}</td>
                                    <td className="p-4 text-right pr-6">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 p-0">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <DropdownMenuItem className="gap-2">
                                                    <LogIn className="h-4 w-4" /> Impersonate
                                                </DropdownMenuItem>
                                                <DropdownMenuItem className="gap-2">
                                                    <Shield className="h-4 w-4" /> Change Role
                                                </DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem className="gap-2 text-red-600 focus:text-red-600 focus:bg-red-50">
                                                    <UserX className="h-4 w-4" /> Suspend Account
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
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
