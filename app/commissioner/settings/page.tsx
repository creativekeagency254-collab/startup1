'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bell, CreditCard, Link, Shield, Users } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function CommissionerSettings() {
    return (
        <div className="min-h-screen bg-gray-50/50">
            <div className="px-6 pt-24 pb-12 max-w-[1000px] mx-auto space-y-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Partner Settings</h1>
                    <p className="text-gray-500 mt-2">Manage your referral profile, payouts, and team preferences.</p>
                </div>

                <Tabs defaultValue="profile" className="w-full">
                    <TabsList className="bg-white border text-gray-500 p-1 mb-8 h-12 w-full max-w-xl justify-start rounded-xl shadow-sm overflow-x-auto">
                        <TabsTrigger value="profile" className="rounded-lg data-[state=active]:bg-purple-50 data-[state=active]:text-purple-900 gap-2">
                            Profile
                        </TabsTrigger>
                        <TabsTrigger value="referral" className="rounded-lg data-[state=active]:bg-purple-50 data-[state=active]:text-purple-900 gap-2">
                            <Link className="h-4 w-4" /> Referral Link
                        </TabsTrigger>
                        <TabsTrigger value="payouts" className="rounded-lg data-[state=active]:bg-purple-50 data-[state=active]:text-purple-900 gap-2">
                            <CreditCard className="h-4 w-4" /> Payouts
                        </TabsTrigger>
                        <TabsTrigger value="notifications" className="rounded-lg data-[state=active]:bg-purple-50 data-[state=active]:text-purple-900 gap-2">
                            <Bell className="h-4 w-4" /> Notifications
                        </TabsTrigger>
                    </TabsList>

                    {/* Profile Settings */}
                    <TabsContent value="profile">
                        <Card className="border-none shadow-sm">
                            <CardHeader>
                                <CardTitle>Commissioner Profile</CardTitle>
                                <CardDescription>How you appear to your referred clients and sub-commissioners.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-center gap-6">
                                    <Avatar className="h-24 w-24 border-4 border-purple-100">
                                        <AvatarFallback className="bg-purple-600 text-white text-2xl">CO</AvatarFallback>
                                    </Avatar>
                                    <Button variant="outline" size="sm">Upload Logo</Button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label>Agency Name</Label>
                                        <Input defaultValue="Creative Orbit" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Contact Email</Label>
                                        <Input defaultValue="contact@creativeorbit.com" />
                                    </div>
                                </div>
                                <Button className="bg-purple-600 hover:bg-purple-700">Save Profile</Button>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Referral Settings */}
                    <TabsContent value="referral">
                        <Card className="border-none shadow-sm">
                            <CardHeader>
                                <CardTitle>Referral Configuration</CardTitle>
                                <CardDescription>Customize your unique referral links and landing pages.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-2">
                                    <Label>Custom Referral Code</Label>
                                    <div className="flex gap-2">
                                        <Input defaultValue="ORBIT2024" className="uppercase font-mono" />
                                        <Button variant="outline">Check Availability</Button>
                                    </div>
                                    <p className="text-xs text-gray-500">Your link: ultra-platform.com/join/ORBIT2024</p>
                                </div>
                                <Separator />
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-base">Public Profile</Label>
                                            <p className="text-sm text-gray-500">Allow potential leads to find you in the directory.</p>
                                        </div>
                                        <Switch defaultChecked />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Payout Settings */}
                    <TabsContent value="payouts">
                        <Card className="border-none shadow-sm">
                            <CardHeader>
                                <CardTitle>Payout Methods</CardTitle>
                                <CardDescription>Manage how you receive your commissions.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-center justify-between p-4 border rounded-lg bg-gray-50">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-blue-100 p-2 rounded">
                                            <CreditCard className="h-6 w-6 text-blue-600" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900">Direct Deposit (Stripe)</p>
                                            <p className="text-sm text-gray-500">**** 4242 &bull; Connected</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm">Edit</Button>
                                </div>
                                <Button className="w-full bg-purple-600 hover:bg-purple-700">Add Payout Method</Button>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
