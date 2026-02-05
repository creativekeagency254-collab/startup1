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
import { ShieldCheck, Lock, CreditCard } from 'lucide-react';

export function DepositModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <div className="mx-auto bg-green-100 p-3 rounded-full mb-4">
                        <ShieldCheck className="h-8 w-8 text-green-600" />
                    </div>
                    <DialogTitle className="text-center text-xl">Secure Your Project 43% Deposit</DialogTitle>
                    <DialogDescription className="text-center">
                        Your funds are held in escrow and only released when you approve milestones.
                    </DialogDescription>
                </DialogHeader>

                <div className="bg-gray-50 p-4 rounded-lg my-4 space-y-3 border border-gray-100">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Project Estimate</span>
                        <span className="font-medium">Ksh 100,000</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Platform Fee (5%)</span>
                        <span className="font-medium">Ksh 5,000</span>
                    </div>
                    <div className="h-px bg-gray-200" />
                    <div className="flex justify-between text-base font-semibold text-gray-900">
                        <span>Deposit Due (43%)</span>
                        <span>Ksh 45,150</span>
                    </div>
                </div>

                <div className="space-y-3">
                    <Button className="w-full gap-2" size="lg">
                        <CreditCard className="h-4 w-4" />
                        Pay via Card (Stripe)
                    </Button>
                    <Button variant="outline" className="w-full gap-2">
                        Pay via M-Pesa / Mobile Money
                    </Button>
                </div>

                <p className="text-xs text-center text-gray-500 mt-4 flex items-center justify-center gap-1">
                    <Lock className="h-3 w-3" />
                    Payments secured by SSL. 110% refund guarantee applies.
                </p>
            </DialogContent>
        </Dialog>
    );
}
