'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, MessageSquare, Scale, CheckCircle2, XCircle } from 'lucide-react';
import { DisputeWorkspace } from '@/components/admin/DisputeWorkspace';
import { useState } from 'react';

export default function AdminDisputes() {
    const [activeDispute, setActiveDispute] = useState<any>(null);

    const disputes = [
        {
            id: 'DSP-291',
            project: 'Logo Design for Tech Brand',
            amount: 'Ksh 25,000',
            reason: 'Client claims work not delivered',
            status: 'Open',
            priority: 'High',
            daysOpen: 3
        },
        {
            id: 'DSP-288',
            project: 'Python Script Optimization',
            amount: 'Ksh 15,000',
            reason: 'Developer unresponsive',
            status: 'Investigating',
            priority: 'Medium',
            daysOpen: 5
        },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Dispute Resolution Center</h1>
                <p className="text-gray-500">Arbitrate conflicts and manage escrow releases.</p>
            </div>

            <div className="grid gap-6">
                {disputes.map((dispute) => (
                    <Card key={dispute.id} className="border-l-4 border-l-red-500">
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <Badge variant="error" className="px-3 py-1">
                                            {dispute.priority} Priority
                                        </Badge>
                                        <span className="text-sm text-gray-500 font-mono">{dispute.id}</span>
                                    </div>
                                    <CardTitle>{dispute.project}</CardTitle>
                                    <CardDescription>Escrow Locked: <span className="font-bold text-gray-900">{dispute.amount}</span></CardDescription>
                                </div>
                                <Badge variant="outline" className="border-orange-200 bg-orange-50 text-orange-700">
                                    {dispute.status}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="bg-gray-50 p-4 rounded-lg flex gap-3 text-sm text-gray-700">
                                <AlertTriangle className="h-5 w-5 text-orange-500 shrink-0" />
                                <div>
                                    <span className="font-bold">Dispute Reason:</span> {dispute.reason}
                                    <p className="mt-1 text-gray-500">Open for {dispute.daysOpen} days. Both parties have submitted evidence.</p>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-between bg-gray-50/50 border-t border-gray-100 p-4">
                            <Button variant="ghost" className="text-gray-600" onClick={() => setActiveDispute(dispute)}>
                                <MessageSquare className="h-4 w-4 mr-2" /> View Evidence Log
                            </Button>
                            <div className="flex gap-2">
                                <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">
                                    <XCircle className="h-4 w-4 mr-2" /> Force Refund
                                </Button>
                                <Button className="bg-emerald-600 hover:bg-emerald-700">
                                    <CheckCircle2 className="h-4 w-4 mr-2" /> Release Funds
                                </Button>
                            </div>
                        </CardFooter>
                    </Card>
                ))}

                {disputes.length === 0 && (
                    <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                        <Scale className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900">All Clear</h3>
                        <p className="text-gray-500">No active disputes requiring resolution.</p>
                    </div>
                )}
            </div>

            <DisputeWorkspace
                isOpen={activeDispute !== null}
                onClose={() => setActiveDispute(null)}
                dispute={activeDispute}
            />
        </div>
    );
}
