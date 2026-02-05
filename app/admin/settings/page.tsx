'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Save, AlertOctagon, RefreshCw } from 'lucide-react';

export default function AdminSettings() {
    return (
        <div className="space-y-8 max-w-4xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Platform Settings</h1>
                    <p className="text-gray-500">Configure global platform parameters and controls.</p>
                </div>
                <Button className="gap-2">
                    <Save className="h-4 w-4" /> Save Changes
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Fees & Economy</CardTitle>
                    <CardDescription>Adjust the platform commission and deposit requirements.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label>Standard Platform Fee (%)</Label>
                            <Input defaultValue="5.0" />
                            <p className="text-xs text-gray-500">Applied to all project milestones upon release.</p>
                        </div>
                        <div className="space-y-2">
                            <Label>Initial Deposit Requirement (%)</Label>
                            <Input defaultValue="43.0" />
                            <p className="text-xs text-gray-500">Percentage of total project value required upfront.</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Feature Flags</CardTitle>
                    <CardDescription>Enable or disable specific platform capabilities.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <Label className="text-base">Allow "Post & Deposit Later"</Label>
                            <p className="text-sm text-gray-500">Clients can post projects without immediate payment.</p>
                        </div>
                        <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                        <div>
                            <Label className="text-base">Developer Signups</Label>
                            <p className="text-sm text-gray-500">Allow new developer accounts to be created.</p>
                        </div>
                        <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                        <div>
                            <Label className="text-base">Maintenance Mode</Label>
                            <p className="text-sm text-gray-500">Restrict access to the platform for updates.</p>
                        </div>
                        <Switch />
                    </div>
                </CardContent>
            </Card>

            <Card className="border-red-100">
                <CardHeader>
                    <CardTitle className="text-red-900 flex items-center gap-2">
                        <AlertOctagon className="h-5 w-5" />
                        Danger Zone
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-100">
                        <div>
                            <h4 className="font-semibold text-red-900">Flush Cache</h4>
                            <p className="text-sm text-red-700">Clear all server-side caches and sessions.</p>
                        </div>
                        <Button variant="outline" className="border-red-200 text-red-700 hover:bg-red-100">
                            <RefreshCw className="h-4 w-4 mr-2" /> Flush
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
