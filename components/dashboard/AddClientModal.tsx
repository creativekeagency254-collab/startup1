'use client';

import React, { useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
    UserPlus,
    CheckCircle2,
    ShieldCheck,
    DollarSign,
    Briefcase,
    Mail,
    User
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface AddClientModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function AddClientModal({
    isOpen,
    onClose,
}: AddClientModalProps) {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        projectTitle: '',
        projectDescription: '',
        budget: '',
    });

    const handleSave = () => {
        // Logic to save lead/client
        onClose();
        setStep(1);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[600px] rounded-[3rem] border-white/10 bg-[#0a0a0c]/90 backdrop-blur-3xl p-10 text-white border">
                <DialogHeader className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-blue-600/20 border border-blue-500/30 rounded-2xl backdrop-blur-md">
                            <UserPlus className="h-6 w-6 text-blue-400" />
                        </div>
                        <div className="text-left">
                            <DialogTitle className="text-3xl font-black text-white tracking-tight">Add New Client</DialogTitle>
                            <DialogDescription className="text-gray-400 font-medium italic">
                                "{step === 1 ? 'Start by identifying the decision maker.' : 'Define the project scope and budget.'}"
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                <div className="py-10 space-y-10">
                    {/* Stepper */}
                    <div className="flex items-center gap-3">
                        <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= 1 ? 'bg-blue-500' : 'bg-white/10'}`} />
                        <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= 2 ? 'bg-blue-500' : 'bg-white/10'}`} />
                    </div>

                    {step === 1 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Client Name</Label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                                        <Input
                                            placeholder="John Doe"
                                            className="h-14 bg-white/5 border-white/10 rounded-2xl pl-12 font-medium text-lg focus-visible:ring-blue-500/50 backdrop-blur-md"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Email Address</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                                        <Input
                                            placeholder="john@company.com"
                                            className="h-14 bg-white/5 border-white/10 rounded-2xl pl-12 font-medium text-lg focus-visible:ring-blue-500/50 backdrop-blur-md"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Company / Organization</Label>
                                <div className="relative">
                                    <Briefcase className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                                    <Input
                                        placeholder="Acme Corp"
                                        className="h-14 bg-white/5 border-white/10 rounded-2xl pl-12 font-medium text-lg focus-visible:ring-blue-500/50 backdrop-blur-md"
                                        value={formData.company}
                                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="space-y-3">
                                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Project Title</Label>
                                <Input
                                    placeholder="e.g. Mobile Banking App v2"
                                    className="h-14 bg-white/5 border-white/10 rounded-2xl px-6 font-black text-lg focus-visible:ring-blue-500/50 backdrop-blur-md"
                                    value={formData.projectTitle}
                                    onChange={(e) => setFormData({ ...formData, projectTitle: e.target.value })}
                                />
                            </div>
                            <div className="space-y-3">
                                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">High-Level Scope</Label>
                                <Textarea
                                    placeholder="Quick summary of deliverables..."
                                    className="min-h-[120px] bg-white/5 border-white/10 rounded-3xl p-6 font-medium focus-visible:ring-blue-500/50 backdrop-blur-md resize-none"
                                    value={formData.projectDescription}
                                    onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
                                />
                            </div>
                            <div className="space-y-3">
                                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Initial Target Budget (Ksh)</Label>
                                <div className="relative">
                                    <DollarSign className="absolute left-4 top-4 h-5 w-5 text-emerald-400" />
                                    <Input
                                        placeholder="1,500,000"
                                        className="h-14 bg-white/5 border-white/10 rounded-2xl pl-12 font-black text-xl text-emerald-400 focus-visible:ring-emerald-500/50 backdrop-blur-md"
                                        value={formData.budget}
                                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <DialogFooter className="gap-4">
                    {step === 2 && (
                        <Button variant="ghost" className="h-14 px-8 rounded-2xl font-black text-xs uppercase tracking-widest text-gray-500" onClick={() => setStep(1)}>
                            Back
                        </Button>
                    )}
                    <Button
                        variant="premium-3d"
                        className="h-16 px-12 text-lg flex-1"
                        onClick={() => step === 1 ? setStep(2) : handleSave()}
                    >
                        {step === 1 ? 'Next Step' : 'Create Project Hub'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
