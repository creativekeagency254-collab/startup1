'use client';

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export function ApproveMilestoneModal({
    open,
    onOpenChange,
    amount,
    milestoneTitle
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    amount: string;
    milestoneTitle: string;
}) {
    const [isProcessing, setIsProcessing] = useState(false);

    const handleApprove = () => {
        setIsProcessing(true);
        // Simulate API call
        setTimeout(() => {
            setIsProcessing(false);
            onOpenChange(false);
        }, 2000);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <div className="mx-auto bg-blue-100 p-3 rounded-full mb-4">
                        <CheckCircle2 className="h-8 w-8 text-blue-600" />
                    </div>
                    <DialogTitle className="text-center text-xl">Approve & Release Funds?</DialogTitle>
                    <DialogDescription className="text-center">
                        You are about to release <strong>{amount}</strong> from escrow for "{milestoneTitle}".
                    </DialogDescription>
                </DialogHeader>

                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-md my-4 flex gap-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-600 shrink-0" />
                    <div className="text-sm text-yellow-800">
                        <p className="font-semibold">This action is irreversible.</p>
                        <p className="mt-1">Once approved, funds are immediately transferred to the developer and commissioner wallets.</p>
                    </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg space-y-3 border border-gray-100">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Payout Split</p>
                    <div className="flex justify-between text-sm">
                        <span>Developer Net</span>
                        <span className="font-medium text-gray-900">70%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span>Commissioner</span>
                        <span className="font-medium text-gray-900">25%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span>Platform Fee</span>
                        <span className="font-medium text-gray-900">5%</span>
                    </div>
                </div>

                <DialogFooter className="flex-col sm:flex-col gap-2">
                    <Button className="w-full gap-2" size="lg" onClick={handleApprove} disabled={isProcessing}>
                        {isProcessing ? 'Processing Transfer...' : 'Confirm Release of Funds'}
                        {!isProcessing && <ArrowRight className="h-4 w-4" />}
                    </Button>
                    <Button variant="ghost" className="w-full" onClick={() => onOpenChange(false)} disabled={isProcessing}>
                        Cancel
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
