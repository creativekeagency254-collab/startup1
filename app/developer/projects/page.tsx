'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

export default function DeveloperProjects() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">My Projects</h1>
                    <p className="text-gray-500">Manage your active development contracts.</p>
                </div>
            </div>

            <div className="grid gap-6">
                {/* Active Project */}
                <Card className="border-l-4 border-l-green-500">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-xl">E-commerce Mobile App</CardTitle>
                            <CardDescription>Client: Acme Corp • Started Oct 1, 2026</CardDescription>
                        </div>
                        <Badge variant="success">Active</Badge>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div className="space-y-1">
                                <p className="text-sm font-medium text-gray-700">Current Milestone</p>
                                <p className="text-lg font-bold">M2: User Authentication</p>
                                <p className="text-sm text-gray-500 flex items-center gap-1">
                                    <Clock className="h-4 w-4" /> Due in 2 days
                                </p>
                            </div>

                            <div className="space-y-1">
                                <p className="text-sm font-medium text-gray-700">Payment Status</p>
                                <p className="text-lg font-bold text-green-600">Ksh 120,000</p>
                                <p className="text-sm text-gray-500 flex items-center gap-1">
                                    <CheckCircle2 className="h-4 w-4 text-green-500" /> Secured in Escrow
                                </p>
                            </div>

                            <div className="flex gap-2">
                                <Button variant="outline">View Spec</Button>
                                <Button>Submit Deliverable</Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Pending Project */}
                <Card className="border-l-4 border-l-yellow-500">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-xl">Fintech Dashboard</CardTitle>
                            <CardDescription>Client: Starlight Finance</CardDescription>
                        </div>
                        <Badge variant="warning">Contract Pending</Badge>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-4 text-sm text-yellow-800 bg-yellow-50 p-3 rounded-md mb-4">
                            <AlertCircle className="h-5 w-5" />
                            Client has sent the contract. Please review and sign to begin.
                        </div>
                        <Button>Review Contract</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
