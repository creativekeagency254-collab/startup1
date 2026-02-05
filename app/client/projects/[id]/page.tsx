'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
    CheckCircle2, Clock, FileText, MessageSquare,
    Shield, Download, AlertTriangle, ChevronRight,
    Paperclip, MoreVertical, Calendar, DollarSign,
    Lock, ArrowUpRight
} from 'lucide-react';

import { use, useState } from 'react';

export default function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
    const { id: projectId } = use(params);
    const [isScheduling, setIsScheduling] = useState(false);
    const [milestoneStatus, setMilestoneStatus] = useState<'review' | 'approved'>('review');

    const handleDownload = (file: string) => {
        alert(`Downloading ${file}...`);
    };

    const handleSchedule = () => {
        setIsScheduling(true);
        // Simulate modal opening
        setTimeout(() => {
            const date = prompt("Enter preferred date (e.g., Oct 28):", "Oct 28");
            if (date) alert(`Meeting request sent for ${date}!`);
            setIsScheduling(false);
        }, 100);
    };

    const handleApprove = () => {
        if (confirm("Are you sure you want to approve this milestone and release funds?")) {
            setMilestoneStatus('approved');
            alert("Milestone approved! Funds released from Escrow.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50/50 flex flex-col">
            {/* 1. Project Level Header */}
            <header className="bg-white border-b border-gray-200 px-6 py-4">
                <div className="max-w-[1600px] mx-auto">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

                        {/* Left: Project Identity */}
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-600/20">
                                G
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <h1 className="text-xl font-bold text-gray-900">Green School Portal</h1>
                                    <Badge variant="outline" className="text-gray-500 font-normal">#{projectId}</Badge>
                                </div>
                                <div className="flex items-center gap-4 text-sm mt-1">
                                    <div className="flex items-center gap-1.5 text-blue-600 font-medium">
                                        <div className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></div>
                                        In Progress
                                    </div>
                                    <span className="text-gray-300">|</span>
                                    <div className="flex items-center gap-1.5 text-gray-500">
                                        <Clock className="h-3.5 w-3.5" />
                                        Due Nov 15, 2026
                                    </div>
                                    <span className="text-gray-300">|</span>
                                    <div className="flex items-center gap-1.5 text-emerald-600">
                                        <Shield className="h-3.5 w-3.5" />
                                        Escrow Secured
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Actions */}
                        <div className="flex items-center gap-3">
                            <div className="flex -space-x-2 mr-4">
                                <Avatar className="border-2 border-white"><AvatarFallback>C</AvatarFallback></Avatar>
                                <Avatar className="border-2 border-white"><AvatarFallback>D</AvatarFallback></Avatar>
                                <Avatar className="border-2 border-white"><AvatarFallback>A</AvatarFallback></Avatar>
                            </div>
                            <Button variant="outline" className="gap-2" onClick={() => handleDownload("Scope_of_Work.pdf")}>
                                <Download className="h-4 w-4" /> SOW
                            </Button>
                            <Button className="gap-2 bg-blue-600 hover:bg-blue-700" onClick={handleSchedule} disabled={isScheduling}>
                                <Calendar className="h-4 w-4" /> Schedule Meeting
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* 2. Main 3-Pane Layout */}
            <div className="flex-1 max-w-[1600px] w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

                {/* Left Pane: Navigation & Quick Links (Compact) */}
                <div className="lg:col-span-2 hidden lg:block space-y-6">
                    <nav className="space-y-1">
                        <Button variant="secondary" className="w-full justify-start gap-3 font-medium bg-blue-50 text-blue-700">
                            <ArrowUpRight className="h-4 w-4" /> Overview
                        </Button>
                        <Button variant="ghost" className="w-full justify-start gap-3 font-medium text-gray-600" onClick={() => alert("Opening file manager...")}>
                            <FileText className="h-4 w-4" /> Files & Assets
                        </Button>
                        <Button variant="ghost" className="w-full justify-start gap-3 font-medium text-gray-600" onClick={() => alert("Opening chat...")}>
                            <MessageSquare className="h-4 w-4" /> Chat
                        </Button>
                        <Button variant="ghost" className="w-full justify-start gap-3 font-medium text-gray-600" onClick={() => alert("Viewing payments...")}>
                            <DollarSign className="h-4 w-4" /> Payments
                        </Button>
                    </nav>

                    <Card className="bg-gray-50 border-gray-200">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-xs uppercase text-gray-500 font-bold tracking-wider">Project Team</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                    <AvatarFallback className="bg-purple-100 text-purple-700 text-xs">CM</AvatarFallback>
                                </Avatar>
                                <div className="text-sm">
                                    <p className="font-medium text-gray-900">Sarah J.</p>
                                    <p className="text-xs text-gray-500">Commissioner</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                    <AvatarFallback className="bg-green-100 text-green-700 text-xs">DV</AvatarFallback>
                                </Avatar>
                                <div className="text-sm">
                                    <p className="font-medium text-gray-900">Code Wizards</p>
                                    <p className="text-xs text-gray-500">Lead Dev</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Middle Pane: Wide Content (Overview, Milestones, Feed) */}
                <div className="lg:col-span-7 space-y-6">

                    {/* Progress Overview Card */}
                    <Card className="border-none shadow-sm bg-gradient-to-br from-white to-gray-50 overflow-hidden">
                        <CardContent className="p-8">
                            <div className="flex items-center gap-8">
                                {/* Big Circular Progress */}
                                <div className="relative h-40 w-40 shrink-0">
                                    <svg className="h-full w-full rotate-[-90deg]" viewBox="0 0 100 100">
                                        <circle cx="50" cy="50" r="45" fill="none" stroke="#e2e8f0" strokeWidth="8" />
                                        {/* Segment 1: Approved */}
                                        <circle cx="50" cy="50" r="45" fill="none" stroke="#10b981" strokeWidth="8" strokeDasharray="283" strokeDashoffset="200" strokeLinecap="round" />
                                        {/* Segment 2: In Progress */}
                                        <circle cx="50" cy="50" r="45" fill="none" stroke="#3b82f6" strokeWidth="8" strokeDasharray="283" strokeDashoffset="240" strokeLinecap="round" className="opacity-50" />
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className="text-4xl font-bold text-gray-900">45%</span>
                                        <span className="text-xs text-gray-500 font-medium uppercase mt-1">Complete</span>
                                    </div>
                                </div>

                                <div className="flex-1">
                                    <h2 className="text-xl font-bold text-gray-900 mb-2">Milestone 3: Payment Integration</h2>
                                    <p className="text-gray-600 mb-4">
                                        Developer has submitted the Stripe connect module. Please review the demo environment and approve release.
                                    </p>
                                    <div className="flex gap-3">
                                        <Button
                                            className="bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-600/20"
                                            onClick={handleApprove}
                                        >
                                            <CheckCircle2 className="h-4 w-4 mr-2" /> Approve & Release Funds
                                        </Button>
                                        <Button variant="outline" className="border-gray-300" onClick={() => alert("Requesting changes form...")}>
                                            Request Changes
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Tabs defaultValue="milestones" className="w-full">
                        <TabsList className="bg-white border text-gray-500 p-1 mb-4 h-11 w-full justify-start rounded-xl">
                            <TabsTrigger value="milestones" className="rounded-lg data-[state=active]:bg-gray-100 data-[state=active]:text-gray-900">Milestones Board</TabsTrigger>
                            <TabsTrigger value="activity" className="rounded-lg data-[state=active]:bg-gray-100 data-[state=active]:text-gray-900">Activity Feed</TabsTrigger>
                            <TabsTrigger value="deliverables" className="rounded-lg data-[state=active]:bg-gray-100 data-[state=active]:text-gray-900">Deliverables</TabsTrigger>
                        </TabsList>

                        <TabsContent value="milestones" className="space-y-4">
                            {/* Milestone 1 - Done */}
                            <div className="bg-white p-4 rounded-xl border border-gray-200 border-l-4 border-l-emerald-500 shadow-sm opacity-75">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="font-bold text-gray-900">1. UI/UX Design Phase</h3>
                                            <Badge variant="success" className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Approved</Badge>
                                        </div>
                                        <p className="text-sm text-gray-500">Delivered Oct 10 • Paid Ksh 50,000</p>
                                    </div>
                                    <Button variant="ghost" size="sm" onClick={() => handleDownload("UI_Assets.zip")}>View Files</Button>
                                </div>
                            </div>

                            {/* Milestone 2 - In Review (Active) */}
                            <div className={`bg-white p-6 rounded-xl border-l-4 shadow-md ring-4 ${milestoneStatus === 'approved' ? 'border-emerald-500 ring-emerald-50 border-emerald-200' : 'border-blue-500 ring-blue-50/50 border-blue-200'}`}>
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="font-bold text-lg text-gray-900">2. Frontend Implementation</h3>
                                            {milestoneStatus === 'approved' ? (
                                                <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Approved</Badge>
                                            ) : (
                                                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">In Review</Badge>
                                            )}
                                        </div>
                                        <p className="text-sm text-gray-500">Due Oct 25 • Weight: 25%</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="block font-bold text-gray-900">Ksh 120,000</span>
                                        <span className="text-xs text-gray-400">Escrow {milestoneStatus === 'approved' ? 'Released' : 'Locked'}</span>
                                    </div>
                                </div>

                                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="p-2 bg-white rounded border border-gray-200 text-teal-600">
                                            <Paperclip className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">Deployment_v1.zip</p>
                                            <button onClick={() => handleDownload("Deployment_v1.zip")} className="text-xs text-blue-600 hover:underline">Download (24MB)</button>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-white rounded border border-gray-200 text-purple-600">
                                            <ArrowUpRight className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">Staging URL</p>
                                            <a href="#" className="text-xs text-blue-600 hover:underline" onClick={(e) => { e.preventDefault(); window.open('https://vercel.com', '_blank'); }}>https://staging-project.vercel.app</a>
                                        </div>
                                    </div>
                                </div>

                                {milestoneStatus !== 'approved' && (
                                    <div className="flex gap-3">
                                        <Button className="flex-1 bg-gray-900 hover:bg-gray-800 text-white" onClick={handleApprove}>Approve Milestone</Button>
                                        <Button variant="outline" className="flex-1" onClick={() => alert("Requesting changes...")}>Request Changes</Button>
                                    </div>
                                )}
                            </div>

                            {/* Milestone 3 - Pending */}
                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 border-l-4 border-l-gray-300 border-dashed">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="font-semibold text-gray-500">3. Backend Integration</h3>
                                            <Badge variant="outline" className="text-gray-400 border-gray-300">Pending</Badge>
                                        </div>
                                        <p className="text-sm text-gray-400">Due Nov 15 • Weight: 30%</p>
                                    </div>
                                </div>
                            </div>
                        </TabsContent>

                        <TabsContent value="activity">
                            <div className="space-y-6 pl-4 border-l-2 border-gray-100 ml-4 py-2">
                                {/* Log Item */}
                                <div className="relative">
                                    <div className="absolute -left-[25px] h-4 w-4 bg-blue-500 rounded-full border-4 border-white"></div>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Today, 10:30 AM</span>
                                        <p className="text-sm text-gray-900"><span className="font-bold">Developer</span> submitted a deliverable for <span className="font-medium">Frontend Implementation</span>.</p>
                                    </div>
                                </div>
                                {/* Log Item */}
                                <div className="relative">
                                    <div className="absolute -left-[25px] h-4 w-4 bg-emerald-500 rounded-full border-4 border-white"></div>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Oct 20, 2:15 PM</span>
                                        <p className="text-sm text-gray-900"><span className="font-bold">You</span> approved <span className="font-medium">UI/UX Design Phase</span>.</p>
                                        <Badge variant="outline" className="w-fit bg-emerald-50 text-emerald-700 border-emerald-100">+ Ksh 50,000 Released</Badge>
                                    </div>
                                </div>
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>

                {/* Right Pane: Finance & Context (Narrow) */}
                <div className="lg:col-span-3 space-y-6">

                    {/* Finance Summary */}
                    <Card className="bg-white shadow-sm border-gray-200">
                        <CardHeader className="pb-4 border-b border-gray-100">
                            <CardTitle className="text-sm flex items-center justify-between">
                                Financial Overview
                                <Lock className="h-3 w-3 text-emerald-600" />
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-4 space-y-4">
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-gray-500">Total Budget</span>
                                    <span className="font-bold text-gray-900">Ksh 450,000</span>
                                </div>
                                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden flex">
                                    <div className="h-full bg-emerald-500 w-[15%]"></div> {/* Paid */}
                                    <div className="h-full bg-blue-500 w-[43%]"></div> {/* Escrow */}
                                </div>
                                <div className="flex justify-between text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-wide">
                                    <span className="text-emerald-600">15% Paid</span>
                                    <span className="text-blue-600">43% Held</span>
                                </div>
                            </div>

                            <Button className="w-full text-xs" variant="outline">
                                View Full Ledger
                            </Button>

                            <div className="bg-blue-50 p-3 rounded-lg text-xs text-blue-700 leading-relaxed">
                                <span className="font-bold block mb-1">Escrow Protected</span>
                                Your funds are held securely until you approve the next milestone.
                            </div>
                        </CardContent>
                    </Card>

                    {/* Risk / SLA */}
                    <Card className="bg-white shadow-sm border-gray-200">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm">Project Health</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Milestone Pace</span>
                                <Badge variant="success" className="h-5 text-[10px]">On Track</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Response Time</span>
                                <Badge variant="success" className="h-5 text-[10px]">&lt; 2 hrs</Badge>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Dispute CTA */}
                    <div className="text-center">
                        <button className="text-xs text-gray-400 hover:text-red-500 underline transition-colors">
                            Problem with this project? Start a dispute.
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
