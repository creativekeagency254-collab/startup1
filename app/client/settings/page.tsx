'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bell, Shield, User, CreditCard, Mail, Lock } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function ClientSettings() {
    return (
        <div className="min-h-screen bg-gray-50/50">
            <div className="px-6 pt-24 pb-12 max-w-[1000px] mx-auto space-y-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Account Settings</h1>
                    <p className="text-gray-500 mt-2">Manage your profile, preferences, and account security.</p>
                </div>

                <Tabs defaultValue="profile" className="w-full">
                    <TabsList className="bg-white border text-gray-500 p-1 mb-8 h-12 w-full max-w-md justify-start rounded-xl shadow-sm">
                        <TabsTrigger value="profile" className="rounded-lg data-[state=active]:bg-gray-100 data-[state=active]:text-gray-900 gap-2">
                            <User className="h-4 w-4" /> Profile
                        </TabsTrigger>
                        <TabsTrigger value="notifications" className="rounded-lg data-[state=active]:bg-gray-100 data-[state=active]:text-gray-900 gap-2">
                            <Bell className="h-4 w-4" /> Notifications
                        </TabsTrigger>
                        <TabsTrigger value="security" className="rounded-lg data-[state=active]:bg-gray-100 data-[state=active]:text-gray-900 gap-2">
                            <Shield className="h-4 w-4" /> Security
                        </TabsTrigger>
                    </TabsList>

                    {/* Profile Settings */}
                    <TabsContent value="profile">
                        <Card className="border-none shadow-sm">
                            <CardHeader>
                                <CardTitle>Profile Information</CardTitle>
                                <CardDescription>Update your photo and personal details.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-center gap-6">
                                    <Avatar className="h-24 w-24 border-4 border-gray-100">
                                        <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" />
                                        <AvatarFallback>AJ</AvatarFallback>
                                    </Avatar>
                                    <div className="space-y-2">
                                        <Button variant="outline" size="sm">Change Photo</Button>
                                        <p className="text-xs text-gray-500">JPG, GIF or PNG. Max size of 800K</p>
                                    </div>
                                </div>
                                <Separator />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="firstName">First name</Label>
                                        <Input id="firstName" defaultValue="Alex" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="lastName">Last name</Label>
                                        <Input id="lastName" defaultValue="Johnson" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email address</Label>
                                        <Input id="email" type="email" defaultValue="alex@techstart.inc" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="company">Company Name</Label>
                                        <Input id="company" defaultValue="TechStart Inc." />
                                    </div>
                                </div>
                                <div className="flex justify-end pt-4">
                                    <Button className="bg-blue-600 hover:bg-blue-700">Save Changes</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Notification Settings */}
                    <TabsContent value="notifications">
                        <Card className="border-none shadow-sm">
                            <CardHeader>
                                <CardTitle>Notifications</CardTitle>
                                <CardDescription>Choose what you want to be notified about.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-4">
                                    <h3 className="font-medium text-gray-900 border-b pb-2">Email Notifications</h3>
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-0.5">
                                            <Label className="text-base">Project Updates</Label>
                                            <p className="text-sm text-gray-500">Receive emails when milestone status changes.</p>
                                        </div>
                                        <Switch defaultChecked />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-0.5">
                                            <Label className="text-base">New Messages</Label>
                                            <p className="text-sm text-gray-500">Receive emails when you get a new message.</p>
                                        </div>
                                        <Switch defaultChecked />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-0.5">
                                            <Label className="text-base">Marketing & Tips</Label>
                                            <p className="text-sm text-gray-500">Receive occasional newsletters and tips.</p>
                                        </div>
                                        <Switch />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Security Settings */}
                    <TabsContent value="security">
                        <Card className="border-none shadow-sm">
                            <CardHeader>
                                <CardTitle>Security</CardTitle>
                                <CardDescription>Manage your password and security preferences.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="current">Current Password</Label>
                                    <Input id="current" type="password" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="new">New Password</Label>
                                        <Input id="new" type="password" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="confirm">Confirm Password</Label>
                                        <Input id="confirm" type="password" />
                                    </div>
                                </div>
                                <div className="bg-yellow-50 p-4 rounded-lg flex items-start gap-3 mt-4">
                                    <Lock className="h-5 w-5 text-yellow-600 mt-0.5" />
                                    <div>
                                        <h4 className="font-medium text-yellow-900">Two-Factor Authentication</h4>
                                        <p className="text-sm text-yellow-700 mt-1">Add an extra layer of security to your account. We recommend enabling 2FA.</p>
                                        <Button variant="outline" size="sm" className="mt-3 border-yellow-200 bg-white hover:bg-yellow-100 text-yellow-800">Enable 2FA</Button>
                                    </div>
                                </div>
                                <div className="flex justify-end pt-4">
                                    <Button className="bg-blue-600 hover:bg-blue-700">Update Password</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
