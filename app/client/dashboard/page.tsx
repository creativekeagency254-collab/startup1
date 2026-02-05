'use client';

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import {
    Lock, Search, Bell, HelpCircle, Plus,
    CheckCircle2, AlertCircle, Calendar as CalendarIcon,
    CreditCard, FileText, MessageSquare, ChevronRight,
    ShieldCheck, Clock, Download
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function ClientDashboard() {
    return (
        <div className="min-h-screen bg-gray-50/50">
            <div className="px-6 pt-24 pb-12 max-w-[1600px] mx-auto space-y-10">

                {/* Header */}
                <header className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-6 border-b border-gray-100">
                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <Avatar className="h-16 w-16 border-2 border-white shadow-md ring-2 ring-gray-100">
                                <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" />
                                <AvatarFallback>AJ</AvatarFallback>
                            </Avatar>
                            <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full bg-emerald-500 border-2 border-white shadow-sm"></span>
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Good Morning, Alex!</h1>
                            <p className="text-gray-500 text-lg mt-1">Here's what's happening with your projects today.</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Button variant="ghost" className="h-10 px-4 gap-2 text-gray-400 hover:text-gray-900">
                            <CalendarIcon className="h-4 w-4" />
                            <span className="text-sm font-medium">Oct 26, 2024</span>
                        </Button>
                        <Button className="h-11 px-6 gap-2 bg-gray-900 hover:bg-gray-800 text-white rounded-lg shadow-sm">
                            <Plus className="h-4 w-4" /> New Request
                        </Button>
                    </div>
                </header>

                {/* Main Layout Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

                    {/* Left Column - Profile & Quick Actions (restored sleek look) */}
                    <div className="lg:col-span-3 space-y-6">
                        {/* Bento Profile Widget */}
                        <div className="relative group overflow-hidden rounded-2xl border border-gray-200 bg-gray-900 text-white min-h-[320px] flex flex-col justify-end p-6 shadow-sm">
                            {/* Background Image */}
                            <div className="absolute inset-0 z-0">
                                <img
                                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                                    alt="Profile Background"
                                    className="h-full w-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                            </div>

                            {/* Content */}
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-4">
                                    <Avatar className="h-12 w-12 border-2 border-white/20">
                                        <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" />
                                        <AvatarFallback>AJ</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <h3 className="text-lg font-bold leading-tight">Alex Johnson</h3>
                                        <p className="text-gray-400 text-xs">TechStart Inc.</p>
                                    </div>
                                </div>

                                <div className="space-y-3 pt-4 border-t border-white/10">
                                    <Button variant="secondary" className="w-full justify-start gap-2 h-9 text-xs bg-white/10 hover:bg-white/20 text-white border-0 backdrop-blur-sm">
                                        <Plus className="h-3.5 w-3.5" /> Start new project
                                    </Button>
                                    <Button variant="secondary" className="w-full justify-start gap-2 h-9 text-xs bg-white/10 hover:bg-white/20 text-white border-0 backdrop-blur-sm">
                                        <MessageSquare className="h-3.5 w-3.5" /> Contact Comm.
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Center Column - Main Projects & Feed */}
                    <div className="lg:col-span-6 space-y-6">

                        {/* Active Project Card */}
                        <Card className="rounded-2xl border-gray-100 shadow-sm overflow-hidden">
                            <CardContent className="p-8">
                                <div className="flex flex-col md:flex-row gap-8 items-start">
                                    {/* Progress Section */}
                                    <div className="flex-1 space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <Badge variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-50 border-blue-100 text-[10px] uppercase tracking-wider font-bold">
                                                        In Progress
                                                    </Badge>
                                                    <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">ID: #9201</span>
                                                </div>
                                                <h2 className="text-2xl font-bold text-gray-900 leading-tight">Green School Portal</h2>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-2xl font-bold text-gray-900">45%</div>
                                                <div className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Complete</div>
                                            </div>
                                        </div>

                                        <Progress value={45} className="h-2 bg-gray-100" indicatorClassName="bg-blue-600 transition-all" />

                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-2 text-sm text-gray-500">
                                            <span>Next: <strong>Payment Integration</strong> due in 3 days</span>

                                            <div className="flex flex-col sm:flex-row items-center gap-3">
                                                <Button size="sm" className="w-full sm:w-auto px-6 h-9 bg-gray-900 hover:bg-gray-800 text-white rounded-lg font-medium text-xs">
                                                    Approve Milestone
                                                </Button>
                                                <Button variant="ghost" size="sm" className="w-full sm:w-auto h-9 px-4 text-gray-400 hover:text-gray-900 text-xs">
                                                    View Demo
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-6 flex items-center justify-between text-[10px] text-gray-400 border-t border-gray-50 pt-4 font-medium uppercase tracking-wider">
                                    <span>Deadline: Nov 15, 2026</span>
                                    <span>#9201</span>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Calendar Below Dashboard Section */}
                        <div className="mt-8">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                                    <CalendarIcon className="h-4 w-4 text-gray-500" />
                                    Upcoming Schedule
                                </h3>
                                <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50">View Full Calendar</Button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                                {/* Example Calendar Cards */}
                                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                                    <Card key={day} className={`border-none shadow-sm ${i === 3 ? 'bg-blue-600 text-white ring-4 ring-blue-100' : 'bg-white'}`}>
                                        <div className="p-4 text-center">
                                            <div className={`text-xs font-medium uppercase mb-1 ${i === 3 ? 'text-blue-200' : 'text-gray-400'}`}>{day}</div>
                                            <div className="text-2xl font-bold mb-2">{21 + i}</div>
                                            {i === 3 && (
                                                <div className="mt-2 bg-white/20 rounded px-2 py-1 text-[10px] font-medium truncate">
                                                    Milestone Review
                                                </div>
                                            )}
                                            {i === 5 && (
                                                <div className="mt-2 bg-purple-50 text-purple-700 rounded px-2 py-1 text-[10px] font-medium truncate">
                                                    Team Retro
                                                </div>
                                            )}
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </div>

                        {/* Timeline Feed */}
                        <div className="space-y-4">
                            <h3 className="font-semibold text-gray-900 pl-1">Project Activity</h3>

                            <div className="relative pl-6 border-l-2 border-gray-100 space-y-8">
                                {/* Feed Item 1 */}
                                <div className="relative">
                                    <div className="absolute -left-[29px] h-3 w-3 rounded-full bg-blue-500 ring-4 ring-white"></div>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="flex items-center gap-2">
                                                <Avatar className="h-6 w-6">
                                                    <AvatarFallback className="bg-blue-100 text-blue-700 text-xs">DV</AvatarFallback>
                                                </Avatar>
                                                <span className="font-medium text-sm text-gray-900">Developer Team</span>
                                            </div>
                                            <span className="text-xs text-gray-400">2h ago</span>
                                        </div>
                                        <p className="text-sm text-gray-600">Submitted UI Design for review. Please check the staging link attached.</p>
                                        <div className="mt-3 flex gap-2">
                                            <Badge variant="outline" className="bg-gray-50 text-gray-600 cursor-pointer hover:bg-gray-100">
                                                staging-v2.vercel.app
                                            </Badge>
                                        </div>
                                    </div>
                                </div>

                                {/* Feed Item 2 */}
                                <div className="relative">
                                    <div className="absolute -left-[29px] h-3 w-3 rounded-full bg-emerald-500 ring-4 ring-white"></div>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="flex items-center gap-2">
                                                <Avatar className="h-6 w-6">
                                                    <AvatarFallback className="bg-emerald-100 text-emerald-700 text-xs">SY</AvatarFallback>
                                                </Avatar>
                                                <span className="font-medium text-sm text-gray-900">System</span>
                                            </div>
                                            <span className="text-xs text-gray-400">Yesterday</span>
                                        </div>
                                        <p className="text-sm text-gray-600">Milestone 2 payment released from Escrow.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Finance & Calendar */}
                    <div className="lg:col-span-3 space-y-6">
                        {/* Finance Widget */}
                        <Card className="rounded-2xl shadow-sm border-gray-100 bg-white">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-base font-semibold flex items-center gap-2">
                                    <Lock className="h-4 w-4 text-emerald-600" />
                                    Escrow Status
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-gray-500">Deposit Paid</span>
                                        <span className="font-medium text-gray-900">43%</span>
                                    </div>
                                    <Progress value={43} className="h-2 bg-gray-100" indicatorClassName="bg-emerald-500" />
                                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                                        <span>Secured</span>
                                        <span>57% Remaining</span>
                                    </div>
                                </div>

                                <Separator />

                                <div className="space-y-2">
                                    <Button variant="outline" className="w-full text-xs justify-between group">
                                        Download Invoice
                                        <Download className="h-3 w-3 text-gray-400 group-hover:text-gray-600" />
                                    </Button>
                                    <div className="bg-emerald-50 p-2 rounded text-xs text-emerald-800 flex items-start gap-2">
                                        <ShieldCheck className="h-3 w-3 mt-0.5 shrink-0" />
                                        110% Refund Guarantee Active
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Mini Calendar */}
                        <Card className="rounded-2xl shadow-sm border-gray-100">
                            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
                                <CardTitle className="text-base font-semibold">Schedule</CardTitle>
                                <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2">
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <div className="flex flex-col items-center bg-blue-50 rounded p-1 min-w-[3rem]">
                                            <span className="text-[10px] text-blue-600 font-bold uppercase">Oct</span>
                                            <span className="text-lg font-bold text-gray-900">24</span>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">Weekly Sync</p>
                                            <p className="text-xs text-gray-500">10:00 AM • Google Meet</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="flex flex-col items-center bg-gray-50 rounded p-1 min-w-[3rem]">
                                            <span className="text-[10px] text-gray-500 font-bold uppercase">Oct</span>
                                            <span className="text-lg font-bold text-gray-900">30</span>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">Milestone Review</p>
                                            <p className="text-xs text-gray-500">2:00 PM • Pending</p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Inbox Preview */}
                        <Card className="rounded-2xl shadow-sm border-gray-100">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-base font-semibold">Latest Messages</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src="https://github.com/shadcn.png" />
                                            <AvatarFallback>DV</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-gray-900 truncate">Dev Team</p>
                                            <p className="text-xs text-gray-500 truncate">Can we reschedule the sync?</p>
                                        </div>
                                        <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                </div>
            </div>
        </div>
    );
}
