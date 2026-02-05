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

export default function PublicIntakePage() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        clientName: '',
        clientEmail: '',
        projectTitle: '',
        projectDescription: '',
        budgetRange: '',
    });

    return (
        <div className="min-h-screen bg-[#0a0a0c] text-white selection:bg-blue-500/30">
            {/* Background Glows */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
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
                    <Badge variant="outline" className="border-blue-500/30 bg-blue-500/10 text-blue-400 px-3 py-1 gap-2 font-black uppercase tracking-wider text-[10px]">
                        <ShieldCheck className="h-3 w-3" /> Escrow Protected 110%
                    </Badge>
                </div>
            </nav>

            <main className="max-w-[1200px] mx-auto px-6 pt-32 pb-24 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                    {/* Left Side: Form Flow */}
                    <div className="lg:col-span-7 space-y-12">
                        <div className="space-y-4">
                            <Badge className="bg-white/5 border-white/10 text-white/60 px-4 py-1.5 rounded-full font-bold uppercase tracking-[0.2em] text-[10px]">
                                Phase 01: Project Intake
                            </Badge>
                            <h1 className="text-5xl md:text-6xl font-black tracking-tighter leading-[0.9]">
                                Secure your <span className="text-blue-500 italic underline decoration-blue-500/30 underline-offset-8">Digital Future.</span>
                            </h1>
                            <p className="text-xl text-gray-400 font-medium max-w-xl">
                                You've been invited by a platform-vetted partner to start your build with absolute security.
                            </p>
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
                                                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Full Name</Label>
                                                    <Input
                                                        placeholder="e.g. John Doe"
                                                        className="h-14 bg-white/5 border-white/10 rounded-2xl focus-visible:ring-blue-500/50 backdrop-blur-md text-lg font-medium px-6"
                                                        value={formData.clientName}
                                                        onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                                                    />
                                                </div>
                                                <div className="space-y-3">
                                                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Work Email</Label>
                                                    <Input
                                                        placeholder="john@company.com"
                                                        className="h-14 bg-white/5 border-white/10 rounded-2xl focus-visible:ring-blue-500/50 backdrop-blur-md text-lg font-medium px-6"
                                                        value={formData.clientEmail}
                                                        onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-3">
                                                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Project High-Level Goal</Label>
                                                <Input
                                                    placeholder="e.g. E-commerce Mobile App for Fashion Brand"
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
                                            disabled={!formData.clientName || !formData.clientEmail}
                                        >
                                            Next Step <ChevronRight className="h-6 w-6 ml-2" />
                                        </Button>
                                    </div>
                                )}

                                {step === 2 && (
                                    <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                                        <div className="space-y-8">
                                            <div className="space-y-3">
                                                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Project Details & Core Features</Label>
                                                <Textarea
                                                    placeholder="Describe what you want to achieve, specific features, and any existing assets..."
                                                    className="min-h-[200px] bg-white/5 border-white/10 rounded-3xl focus-visible:ring-blue-500/50 backdrop-blur-md text-lg font-medium p-8 resize-none"
                                                    value={formData.projectDescription}
                                                    onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
                                                />
                                            </div>
                                            <div className="space-y-3">
                                                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Estimated Budget (Ksh)</Label>
                                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                    {['100k-500k', '500k-1.5M', '1.5M-5M', '5M+'].map((range) => (
                                                        <button
                                                            key={range}
                                                            onClick={() => setFormData({ ...formData, budgetRange: range })}
                                                            className={`h-14 rounded-2xl border font-black text-sm transition-all ${formData.budgetRange === range ? 'bg-blue-600 border-blue-400' : 'bg-white/5 border-white/10 hover:bg-white/10 text-gray-400'}`}
                                                        >
                                                            {range}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <Button variant="ghost" className="h-16 px-8 rounded-2xl text-gray-500 font-bold hover:text-white" onClick={() => setStep(1)}>Back</Button>
                                            <Button
                                                variant="premium-3d"
                                                className="h-16 px-12 text-xl flex-1 md:flex-none"
                                                onClick={() => setStep(3)}
                                            >
                                                Review Protection <ShieldCheck className="h-6 w-6 ml-2 text-emerald-400" />
                                            </Button>
                                        </div>
                                    </div>
                                )}

                                {step === 3 && (
                                    <div className="space-y-10 animate-in fade-in zoom-in-95 duration-500">
                                        <div className="p-10 rounded-[3rem] bg-blue-600/10 border-2 border-blue-500/30 backdrop-blur-2xl relative overflow-hidden group">
                                            <div className="absolute top-0 right-0 p-8">
                                                <Lock className="h-12 w-12 text-blue-500/20" />
                                            </div>
                                            <div className="space-y-8 relative z-10">
                                                <div>
                                                    <h3 className="text-3xl font-black mb-2">Secure Escrow Protection</h3>
                                                    <p className="text-blue-200 font-medium">Your investment is fully insured by Creative's 110% Guarantee.</p>
                                                </div>

                                                <div className="space-y-4">
                                                    <div className="flex justify-between items-center px-2">
                                                        <span className="font-black text-xl uppercase tracking-widest text-blue-100">Escrow Deposit</span>
                                                        <span className="text-5xl font-black text-white">43%</span>
                                                    </div>
                                                    <div className="h-4 w-full bg-white/10 rounded-full overflow-hidden border border-white/5">
                                                        <div className="h-full w-[43%] bg-gradient-to-r from-blue-500 to-emerald-500" />
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                                                    <div className="flex items-start gap-4 p-5 bg-white/5 rounded-[2rem] border border-white/10 backdrop-blur-md">
                                                        <CheckCircle2 className="h-6 w-6 text-emerald-400 shrink-0" />
                                                        <p className="text-sm font-medium text-gray-300">Milestone payments held until you approve quality.</p>
                                                    </div>
                                                    <div className="flex items-start gap-4 p-5 bg-white/5 rounded-[2rem] border border-white/10 backdrop-blur-md">
                                                        <ShieldCheck className="h-6 w-6 text-emerald-400 shrink-0" />
                                                        <p className="text-sm font-medium text-gray-300">Automated 110% refund for failed deliveries.</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex flex-col md:flex-row gap-6">
                                            <Button
                                                variant="premium-3d"
                                                className="h-20 px-16 text-2xl flex-1 bg-emerald-600 border-emerald-400"
                                                onClick={() => alert('Redirecting to Payment Gateway...')}
                                            >
                                                Start Project Now <Rocket className="h-8 w-8 ml-4" />
                                            </Button>
                                            <div className="flex flex-col justify-center px-8 py-4 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md text-center md:text-left">
                                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 mb-1">Estimated Deposit</span>
                                                <span className="text-2xl font-black text-white">Secure Portal</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Identity & Trust */}
                    <div className="lg:col-span-5 relative">
                        <div className="sticky top-32 space-y-8">
                            {/* Vetted Commissioner Card */}
                            <Card className="rounded-[3rem] border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl p-2 relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-emerald-500/5 opacity-40 transition-opacity duration-1000" />
                                <div className="p-8 space-y-8 relative z-10">
                                    <div className="flex items-center gap-6">
                                        <div className="relative">
                                            <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full blur-[8px] opacity-20" />
                                            <Avatar className="h-24 w-24 border-[4px] border-[#0a0a0c] relative shadow-2xl">
                                                <AvatarImage src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200" />
                                                <AvatarFallback>AM</AvatarFallback>
                                            </Avatar>
                                            <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-2 border-[4px] border-[#0a0a0c] shadow-lg">
                                                <CheckCircle2 className="h-4 w-4" />
                                            </div>
                                        </div>
                                        <div>
                                            <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400 mb-2 font-black uppercase tracking-widest text-[8px]">Verified Partner</Badge>
                                            <h3 className="text-2xl font-black tracking-tight">Aisha Mwangi</h3>
                                            <p className="text-gray-400 font-medium">Head of Scoping — Nairobi Hive</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4 pt-2">
                                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Trust Score</span>
                                            <span className="font-black text-emerald-400 text-lg italic">9.8 / 10</span>
                                        </div>
                                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Vetted Success</span>
                                            <span className="font-black text-white text-lg tracking-tighter">42 Projects</span>
                                        </div>
                                    </div>

                                    <div className="space-y-4 pt-4 border-t border-white/5">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 leading-none">Scoping Call Included</p>
                                        <div className="flex items-center justify-between p-6 bg-blue-600/20 rounded-[2.5rem] border border-blue-500/30">
                                            <div>
                                                <p className="text-sm font-black text-white">Feb 12, 11:30 AM</p>
                                                <p className="text-[10px] font-bold text-blue-400 uppercase">Kickoff Meeting Guaranteed</p>
                                            </div>
                                            <Calendar className="h-6 w-6 text-blue-400" />
                                        </div>
                                    </div>
                                </div>
                            </Card>

                            {/* Trust Pulse */}
                            <div className="p-8 bg-emerald-500/5 rounded-[2.5rem] border border-emerald-500/10 flex items-center gap-6">
                                <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
                                <div>
                                    <p className="text-sm font-black text-emerald-400 uppercase tracking-widest">Live Security</p>
                                    <p className="text-xs text-gray-500 font-medium">Platform verified your entry token. Secure session active.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}
