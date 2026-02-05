'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Building2, CreditCard, Users, Mail, Plus } from 'lucide-react';

export default function ClientProfile() {
    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Company Settings</h1>
                    <p className="text-gray-500">Manage your organization profile, billing, and team members.</p>
                </div>
                <Button>Save Changes</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Col: Company Info */}
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Building2 className="h-5 w-5 text-gray-500" />
                                Company Details
                            </CardTitle>
                            <CardDescription>Your public business profile visible to developers.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="h-16 w-16 bg-gray-100 rounded-lg flex items-center justify-center text-2xl font-bold text-gray-400 border border-gray-200">
                                    AC
                                </div>
                                <Button variant="outline" size="sm">Upload Logo</Button>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="companyName">Company Name</Label>
                                    <Input id="companyName" defaultValue="Acme Corp" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="website">Website</Label>
                                    <Input id="website" defaultValue="https://acme.com" />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="industry">Industry</Label>
                                <Input id="industry" defaultValue="Technology & Software" />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="description">About Company</Label>
                                <Input id="description" defaultValue="We are a leading provider of widgets and digital solutions..." />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <CreditCard className="h-5 w-5 text-gray-500" />
                                Billing Information
                            </CardTitle>
                            <CardDescription>Manage your payment methods and invoicing details.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className="h-8 w-12 bg-gray-800 rounded flex items-center justify-center text-white text-xs font-bold">
                                        VISA
                                    </div>
                                    <div>
                                        <p className="font-medium text-sm">Visa ending in 4242</p>
                                        <p className="text-xs text-gray-500">Expires 12/28</p>
                                    </div>
                                </div>
                                <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">Default</Badge>
                            </div>

                            <Button variant="outline" className="w-full text-blue-600 border-blue-200 hover:bg-blue-50">
                                + Add Payment Method
                            </Button>

                            <div className="grid gap-2 pt-4 border-t border-gray-100">
                                <Label>Billing Address</Label>
                                <Input defaultValue="123 Innovation Drive, Nairobi, Kenya" />
                            </div>
                            <div className="grid gap-2">
                                <Label>Tax ID / PIN</Label>
                                <Input defaultValue="P051234567Z" />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Col: Team */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="flex items-center gap-2 text-base">
                                    <Users className="h-4 w-4 text-gray-500" />
                                    Team Members
                                </CardTitle>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {[
                                { name: 'Alice CEO', role: 'Admin', email: 'alice@acme.com' },
                                { name: 'Bob Tech', role: 'Editor', email: 'bob@acme.com' },
                                { name: 'Carol Finance', role: 'Billing', email: 'carol@acme.com' }
                            ].map((member, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <Avatar className="h-8 w-8">
                                        <AvatarFallback className="text-xs">{member.name.substring(0, 2)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate">{member.name}</p>
                                        <p className="text-xs text-gray-500 truncate">{member.email}</p>
                                    </div>
                                    <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
                                        {member.role}
                                    </span>
                                </div>
                            ))}
                            <Button variant="outline" size="sm" className="w-full mt-2">
                                Invite Member
                            </Button>
                        </CardContent>
                    </Card>

                    <Card className="bg-blue-50 border-blue-100">
                        <CardHeader>
                            <CardTitle className="text-base text-blue-900">Need Help?</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-blue-800 mb-4">
                                Contact our dedicated support team for help with billing, project management, or disputes.
                            </p>
                            <Button className="w-full bg-blue-600 hover:bg-blue-700">Contact Support</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
