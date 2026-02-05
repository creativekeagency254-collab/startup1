'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bell, Briefcase, Code, CreditCard, Shield, User } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

export default function DeveloperSettings() {
    return (
        <div className="min-h-screen bg-gray-50/50">
            <div className="px-6 pt-24 pb-12 max-w-[1000px] mx-auto space-y-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Developer Settings</h1>
                    <p className="text-gray-500 mt-2">Manage your skills, availability, and billing details.</p>
                </div>

                <Tabs defaultValue="profile" className="w-full">
                    <TabsList className="bg-white border text-gray-500 p-1 mb-8 h-12 w-full max-w-xl justify-start rounded-xl shadow-sm overflow-x-auto">
                        <TabsTrigger value="profile" className="rounded-lg data-[state=active]:bg-green-50 data-[state=active]:text-green-900 gap-2">
                            Profile
                        </TabsTrigger>
                        <TabsTrigger value="skills" className="rounded-lg data-[state=active]:bg-green-50 data-[state=active]:text-green-900 gap-2">
                            <Code className="h-4 w-4" /> Skills & Bio
                        </TabsTrigger>
                        <TabsTrigger value="projects" className="rounded-lg data-[state=active]:bg-green-50 data-[state=active]:text-green-900 gap-2">
                            <Briefcase className="h-4 w-4" /> Availability
                        </TabsTrigger>
                        <TabsTrigger value="billing" className="rounded-lg data-[state=active]:bg-green-50 data-[state=active]:text-green-900 gap-2">
                            <CreditCard className="h-4 w-4" /> Billing
                        </TabsTrigger>
                    </TabsList>

                    {/* Profile Settings */}
                    <TabsContent value="profile">
                        <Card className="border-none shadow-sm">
                            <CardHeader>
                                <CardTitle>Public Profile</CardTitle>
                                <CardDescription>This is what clients and commissioners will see.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-center gap-6">
                                    <Avatar className="h-24 w-24 border-4 border-green-100">
                                        <AvatarFallback className="bg-green-600 text-white text-2xl">DV</AvatarFallback>
                                    </Avatar>
                                    <Button variant="outline" size="sm">Update Photo</Button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label>Full Name</Label>
                                        <Input defaultValue="David Dev" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>GitHub Username</Label>
                                        <Input defaultValue="davidcode" />
                                    </div>
                                </div>
                                <Button className="bg-green-600 hover:bg-green-700">Save Profile</Button>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Skills Settings */}
                    <TabsContent value="skills">
                        <Card className="border-none shadow-sm">
                            <CardHeader>
                                <CardTitle>Skills & Expertise</CardTitle>
                                <CardDescription>Highlight your tech stack to get matched with better projects.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-2">
                                    <Label>Professional Bio</Label>
                                    <Textarea
                                        className="min-h-[120px]"
                                        defaultValue="Senior Full Stack Developer specializing in React, Node.js, and modern cloud architectures. 5+ years of experience building scalable applications."
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Primary Skills (Comma separated)</Label>
                                    <Input defaultValue="React, TypeScript, Node.js, PostgreSQL, AWS" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Hourly Rate (Ksh/hr)</Label>
                                    <Input type="number" defaultValue="85" className="max-w-[150px]" />
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Availability Settings */}
                    <TabsContent value="projects">
                        <Card className="border-none shadow-sm">
                            <CardHeader>
                                <CardTitle>Work Availability</CardTitle>
                                <CardDescription>Set your status to control new project invitations.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <Label className="text-base text-green-700">Open to Work</Label>
                                        <p className="text-sm text-gray-500">I am actively looking for new opportunities.</p>
                                    </div>
                                    <Switch defaultChecked />
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <Label className="text-base">Full-time Projects</Label>
                                        <p className="text-sm text-gray-500">I am available for {'>'}30 hrs/week commitments.</p>
                                    </div>
                                    <Switch defaultChecked />
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
