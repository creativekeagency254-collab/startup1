'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, ShieldCheck, Users, TrendingUp, CheckCircle2 } from 'lucide-react';
import { EscrowStrip } from '@/components/shared/EscrowStrip';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Navigation */}
            <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
                            Ultra
                        </span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
                        <Link href="#clients" className="hover:text-primary transition-colors">Find Talent</Link>
                        <Link href="#developers" className="hover:text-primary transition-colors">Find Work</Link>
                        <Link href="#commissioners" className="hover:text-primary transition-colors">For Sales</Link>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 hidden sm:block">
                            Sign In
                        </Link>
                        <Button asChild>
                            <Link href="/client/dashboard">Get Started <ArrowRight className="ml-2 h-4 w-4" /></Link>
                        </Button>
                    </div>
                </div>
            </nav>

            <EscrowStrip className="sticky top-16 z-40" />

            {/* Hero Section */}
            <section className="relative px-4 pt-16 pb-24 lg:pt-32 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-blue-50 to-white -z-10 rounded-b-[50%]" />

                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 leading-[1.1]">
                        The <span className="text-primary">Trusted</span> Marketplace for <br className="hidden md:block" />
                        East African Tech Talent
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Hire verified developers with <strong>Escrow Protection</strong>.
                        We hold your 43% deposit until you approve the work.
                        110% refund guarantee on disputes.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                        <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-xl shadow-blue-900/10">
                            Post a Project
                        </Button>
                        <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full bg-white">
                            Join as Developer
                        </Button>
                    </div>
                    <p className="text-sm text-gray-500 pt-4">
                        Trusted by 500+ businesses in Kenya, Uganda, and Tanzania.
                    </p>
                </div>
            </section>

            {/* Three Pillars Section */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900">Built for Everyone in the Ecosystem</h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* For Clients */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-shadow">
                            <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
                            <div className="h-12 w-12 bg-blue-50 rounded-xl flex items-center justify-center text-primary mb-6">
                                <ShieldCheck className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">For Clients</h3>
                            <p className="text-gray-500 mb-6">
                                Secure your project with milestone-based escrow. You only pay when deliverables are met.
                            </p>
                            <ul className="space-y-3 text-sm text-gray-600 mb-8">
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Verified Talent Only</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> 43% Deposit Escrow</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Dispute Resolution</li>
                            </ul>
                            <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                                Find Talent
                            </Button>
                        </div>

                        {/* For Developers */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-shadow">
                            <div className="absolute top-0 left-0 w-full h-1 bg-green-500" />
                            <div className="h-12 w-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600 mb-6">
                                <Users className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">For Developers</h3>
                            <p className="text-gray-500 mb-6">
                                Get paid on time, every time. Build your reputation and access high-value projects.
                            </p>
                            <ul className="space-y-3 text-sm text-gray-600 mb-8">
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Guaranteed Payments</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Global Exposure</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Skill Verification</li>
                            </ul>
                            <Button variant="outline" className="w-full group-hover:bg-green-600 group-hover:text-white transition-colors">
                                Start Earning
                            </Button>
                        </div>

                        {/* For Commissioners */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-shadow">
                            <div className="absolute top-0 left-0 w-full h-1 bg-purple-500" />
                            <div className="h-12 w-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 mb-6">
                                <TrendingUp className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">For Sales Partners</h3>
                            <p className="text-gray-500 mb-6">
                                Connect clients to our platform and earn lifetime commissions on their projects.
                            </p>
                            <ul className="space-y-3 text-sm text-gray-600 mb-8">
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> 20-35% Commission</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Real-time Tracking</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Marketing Assets</li>
                            </ul>
                            <Button variant="outline" className="w-full group-hover:bg-purple-600 group-hover:text-white transition-colors">
                                Become a Partner
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-300 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div>
                        <h4 className="text-white font-bold mb-4">Platform</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="hover:text-white">How it Works</Link></li>
                            <li><Link href="#" className="hover:text-white">Pricing</Link></li>
                            <li><Link href="#" className="hover:text-white">Trust & Safety</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Roles</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="hover:text-white">Client Dashboard</Link></li>
                            <li><Link href="#" className="hover:text-white">For Developers</Link></li>
                            <li><Link href="#" className="hover:text-white">Commissioners</Link></li>
                        </ul>
                    </div>
                    <div className="col-span-2">
                        <h4 className="text-white font-bold mb-4">Subscribe to our newsletter</h4>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-gray-800 border-none rounded-md px-4 py-2 text-sm w-full max-w-xs focus:ring-1 focus:ring-primary"
                            />
                            <Button>Subscribe</Button>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 text-sm text-center">
                    © 2026 Ultra Escrow Marketplace. All rights reserved.
                </div>
            </footer>
        </div>
    );
}
