'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
    ShieldCheck,
    Lock,
    ArrowRight,
    CheckCircle2,
    Calendar,
    ChevronRight,
    MessageSquare,
    DollarSign,
    Rocket
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function TokenIntakePage({ params }: { params: { token: string } }) {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        clientName: '',
        clientEmail: '',
        projectTitle: '',
        projectDescription: '',
        budgetRange: '',
    });

    // Mock loading state
    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-[#0a0a0c]">
            <div className="flex flex-col items-center gap-8">
                <div className="h-20 w-20 bg-blue-500/10 rounded-3xl border border-blue-500/20 flex items-center justify-center animate-pulse">
                    <Rocket className="h-10 w-10 text-blue-500" />
                </div>
                <div className="space-y-2 text-center">
                    <p className="text-sm font-black text-gray-400 uppercase tracking-[0.3em] animate-pulse">Secure Intake Syncing</p>
                    <p className="text-xs text-blue-500 font-bold">Token: {params.token}</p>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#0a0a0c] text-white selection:bg-blue-500/30">
            {/* Background Glows */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
            </div>

            {/* Sticky Header */}
            <nav className="fixed top-0 inset-x-0 z-50 bg-[#0a0a0c]/80 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center shadow-2xl">
                        <div className="h-5 w-5 border-[3px] border-black rounded-lg" />
                    </div>
                    <span className="font-black text-2xl tracking-tighter uppercase italic">Creative</span>
                </div>
                <div className="flex items-center gap-4">
                    <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400 px-3 py-1 gap-2 font-black uppercase tracking-wider text-[10px]">
                        <Lock className="h-3 w-3" /> Secure Session Active
                    </Badge>
                </div>
            </nav>

            <main className="max-w-[1200px] mx-auto px-6 pt-32 pb-24 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                    {/* Left Side: Form Flow */}
                    <div className="lg:col-span-7 space-y-12">
                        <div className="space-y-4">
                            <Badge className="bg-white/5 border-white/10 text-white/60 px-4 py-1.5 rounded-full font-bold uppercase tracking-[0.2em] text-[10px]">
                                Private Intake Access
                            </Badge>
                            <h1 className="text-5xl md:text-6xl font-black tracking-tighter leading-[0.9]">
                                Finalizing your <span className="text-blue-500 italic underline decoration-blue-500/30 underline-offset-8">Project Hub.</span>
                            </h1>
                        </div>

                        <div className="space-y-8">
                            {/* Step Indicator */}
                            <div className="flex items-center justify-between max-w-md">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="flex items-center gap-4 flex-1 last:flex-none">
                                        <div className={`h-12 w-12 rounded-2xl flex items-center justify-center font-black transition-all duration-500 border-2 ${step >= i ? 'bg-blue-600 border-blue-400 text-white' : 'bg-white/5 border-white/10 text-white/20'}`}>
                                            {step > i ? <CheckCircle2 className="h-6 w-6" /> : i}
                                        </div>
                                        {i < 3 && <div className={`h-px flex-1 transition-all duration-1000 ${step > i ? 'bg-blue-500' : 'bg-white/10'}`} />}
                                    </div>
                                ))}
                            </div>

                            {/* Form Steps */}
                            <div className="min-h-[400px]">
                                {step === 1 && (
                                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                        <div className="space-y-8">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div className="space-y-3">
                                                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Confirm Identity</Label>
                                                    <Input
                                                        placeholder="Full Name"
                                                        className="h-14 bg-white/5 border-white/10 rounded-2xl focus-visible:ring-blue-500/50 backdrop-blur-md text-lg font-medium px-6"
                                                        value={formData.clientName}
                                                        onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                                                    />
                                                </div>
                                                <div className="space-y-3">
                                                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Email Address</Label>
                                                    <Input
                                                        placeholder="Email"
                                                        className="h-14 bg-white/5 border-white/10 rounded-2xl focus-visible:ring-blue-500/50 backdrop-blur-md text-lg font-medium px-6"
                                                        value={formData.clientEmail}
                                                        onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-3">
                                                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Project Milestone 01</Label>
                                                <Input
                                                    placeholder="e.g. Initial UI Concepts & Backend Setup"
                                                    className="h-14 bg-white/5 border-white/10 rounded-2xl focus-visible:ring-blue-500/50 backdrop-blur-md text-lg font-medium px-6"
                                                    value={formData.projectTitle}
                                                    onChange={(e) => setFormData({ ...formData, projectTitle: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                        <Button
                                            variant="premium-3d"
                                            className="h-16 px-12 text-xl w-full md:w-auto"
                                            onClick={() => setStep(2)}
                                        >
                                            Next Step <ChevronRight className="h-6 w-6 ml-2" />
                                        </Button>
                                    </div>
                                )}

                                {step === 2 && (
                                    <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                                        <div className="space-y-8">
                                            <div className="space-y-3">
                                                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Specific Requirements</Label>
                                                <Textarea
                                                    placeholder="Details about the first delivery phase..."
                                                    className="min-h-[200px] bg-white/5 border-white/10 rounded-3xl focus-visible:ring-blue-500/50 backdrop-blur-md text-lg font-medium p-8 resize-none"
                                                    value={formData.projectDescription}
                                                    onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <Button variant="ghost" className="h-16 px-8 rounded-2xl text-gray-500 font-bold hover:text-white" onClick={() => setStep(1)}>Back</Button>
                                            <Button
                                                variant="premium-3d"
                                                className="h-16 px-12 text-xl flex-1 md:flex-none"
                                                onClick={() => setStep(3)}
                                            >
                                                Enter Escrow Protection <ShieldCheck className="h-6 w-6 ml-2 text-emerald-400" />
                                            </Button>
                                        </div>
                                    </div>
                                )}

                                {step === 3 && (
                                    <div className="space-y-10 animate-in fade-in zoom-in-95 duration-500">
                                        <div className="p-10 rounded-[3rem] bg-blue-600/10 border-2 border-blue-500/30 backdrop-blur-2xl relative overflow-hidden group">
                                            <div className="space-y-8 relative z-10 text-center max-w-md mx-auto">
                                                <div className="h-20 w-20 bg-blue-500 rounded-3xl flex items-center justify-center mx-auto">
                                                    <Lock className="h-10 w-10 text-white" />
                                                </div>
                                                <div>
                                                    <h3 className="text-3xl font-black mb-2">Platform Escrow</h3>
                                                    <p className="text-blue-200 font-medium italic">"Safe, Transparent, Guaranteed."</p>
                                                </div>

                                                <div className="p-8 bg-black/40 rounded-[2rem] border border-white/10 backdrop-blur-md space-y-4">
                                                    <div className="flex justify-between items-center px-2">
                                                        <span className="font-black text-sm uppercase tracking-[0.2em] text-blue-400">Escrow Value</span>
                                                        <span className="text-3xl font-black text-white">43%</span>
                                                    </div>
                                                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                                        <div className="h-full w-[43%] bg-blue-500" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <Button
                                            variant="premium-3d"
                                            className="h-20 px-16 text-2xl w-full bg-emerald-600 border-emerald-400"
                                            onClick={() => alert('Activating Project Escrow...')}
                                        >
                                            Secure Project Now <Rocket className="h-8 w-8 ml-4" />
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Shared Verification */}
                    <div className="lg:col-span-5 relative">
                        <div className="sticky top-32 space-y-8">
                            {/* Protection Status */}
                            <Card className="rounded-[3rem] border-white/10 bg-white/5 backdrop-blur-2xl p-8 space-y-8">
                                <h3 className="text-xl font-black flex items-center gap-3">
                                    <ShieldCheck className="h-6 w-6 text-blue-400" />
                                    Creative Guarantee
                                </h3>

                                <div className="space-y-6">
                                    <div className="flex gap-4">
                                        <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="h-5 w-5 text-blue-400" />
                                        </div>
                                        <div>
                                            <p className="font-bold">Institutional Security</p>
                                            <p className="text-xs text-gray-500">Funds are stored in a tiered cold-wallet escrow system.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="h-5 w-5 text-blue-400" />
                                        </div>
                                        <div>
                                            <p className="font-bold">110% Refund Policy</p>
                                            <p className="text-xs text-gray-500">If the project fails to meet approved milestones, you get 110% back.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="h-5 w-5 text-blue-400" />
                                        </div>
                                        <div>
                                            <p className="font-bold">Vetted Network</p>
                                            <p className="text-xs text-gray-500">Your partner has completed the mandatory anti-fraud verification.</p>
                                        </div>
                                    </div>
                                </div>
                            </Card>

                            <div className="p-8 bg-blue-600/5 rounded-[2.5rem] border border-blue-500/10 text-center">
                                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400 mb-2">Support Active</p>
                                <p className="text-sm font-medium text-gray-400 italic">"Our team is standing by to assist with your kickoff."</p>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}
