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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { DepositModal } from '@/components/features/payments/DepositModal';

export function IntakeModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
    const [step, setStep] = useState<1 | 2>(1);
    const [showDeposit, setShowDeposit] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In real app, submit to API here
        setShowDeposit(true);
        onOpenChange(false);
    };

    const handlePostLater = () => {
        // Just close, assuming data is saved as draft/pending
        onOpenChange(false);
    }

    return (
        <>
            <Dialog open={open} onOpenChange={onOpenChange}>
                <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                        <DialogTitle>Start a New Project</DialogTitle>
                        <DialogDescription>
                            Tell us about your project. We'll match you with verified developers or you can invite your own.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleSubmit} className="space-y-6 mt-4">
                        <div className="grid gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="title">Project Title</Label>
                                <Input id="title" placeholder="e.g. Mobile E-commerce App" required />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="brief">Project Brief</Label>
                                <Textarea
                                    id="brief"
                                    placeholder="Describe your goals, key features, and timeline..."
                                    className="h-32"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="budget">Budget Range</Label>
                                    <select className="flex h-9 w-full rounded-md border border-gray-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">
                                        <option>Select budget...</option>
                                        <option>&lt; $2,000</option>
                                        <option>$2,000 - $10,000</option>
                                        <option>$10,000 - $50,000</option>
                                        <option>&gt; $50,000</option>
                                    </select>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="deadline">Target Deadline</Label>
                                    <Input id="deadline" type="date" />
                                </div>
                            </div>
                        </div>

                        <DialogFooter className="gap-2 sm:gap-0">
                            <Button type="button" variant="ghost" onClick={handlePostLater} className="text-gray-500 hover:text-gray-900">
                                Post & Deposit Later
                            </Button>
                            <div className="flex gap-2">
                                <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                                <Button type="submit">Deposit Now</Button>
                            </div>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <DepositModal open={showDeposit} onOpenChange={setShowDeposit} />
        </>
    );
}
