'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { KPICard } from '@/components/dashboard/KPICard';
import { Activity, Users, DollarSign, AlertTriangle, Cloud, Server, Briefcase, ChevronRight, CheckCircle2, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { CircularProgress } from '@/components/ui/circular-progress';

export default function AdminDashboard() {
    const alerts = [
        { id: 1, type: 'critical', message: 'High API latency detected in region us-east-1', time: '12m ago' },
        { id: 2, type: 'warning', message: 'Suspicious login attempt blocked for user #492', time: '45m ago' },
    ];

    const activeProjects = [
        { id: 'PRJ-001', title: 'E-commerce Mobile App', client: 'TechStart', milestones: '3/5', progress: 65, escrow: 'Ksh 450k', status: 'Healthy' },
        { id: 'PRJ-002', title: 'Payment Gateway Integration', client: 'FinCorp', milestones: '1/4', progress: 25, escrow: 'Ksh 1.2M', status: 'At Risk' },
        { id: 'PRJ-003', title: 'SaaS Alpha Launch', client: 'Launchpad', milestones: '4/4', progress: 100, escrow: 'Ksh 300k', status: 'Pending Approval' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">System Overview</h1>
                <p className="text-gray-500 dark:text-gray-400">Platform health and critical metrics.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <KPICard
                    title="Total Escrow Held"
                    value="Ksh 12.4M"
                    icon={DollarSign}
                    trend="+8%"
                    trendUp={true}
                    description="Across 45 active projects"
                />
                <KPICard
                    title="Active Users"
                    value="1,240"
                    icon={Users}
                    trend="+120"
                    trendUp={true}
                    description="Since last week"
                />
                <KPICard
                    title="Pending Disputes"
                    value="3"
                    icon={AlertTriangle}
                    description="Requires attention"
                    className="border-red-200 bg-red-50 dark:bg-red-900/10 dark:border-red-900"
                />
                <KPICard
                    title="System Status"
                    value="99.9%"
                    icon={Activity}
                    description="Uptime (last 30 days)"
                />
            </div>

            {/* Active Projects Overview */}
            <Card className="rounded-[2rem] border-gray-100 shadow-sm overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between border-b border-gray-50 pb-6">
                    <div>
                        <CardTitle className="text-xl font-black flex items-center gap-2">
                            <Briefcase className="h-5 w-5 text-blue-500" />
                            Active Projects Overview
                        </CardTitle>
                        <CardDescription>Track mission-critical builds and escrow health.</CardDescription>
                    </div>
                    <Button variant="ghost" size="sm" className="font-bold text-blue-600">
                        View All Projects <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="divide-y divide-gray-50">
                        {activeProjects.map((project) => (
                            <div key={project.id} className="flex items-center justify-between p-6 hover:bg-gray-50/50 transition-colors">
                                <div className="flex items-center gap-6">
                                    <CircularProgress progress={project.progress} size={56} />
                                    <div>
                                        <h4 className="font-bold text-gray-900">{project.title}</h4>
                                        <p className="text-xs text-gray-500 font-medium">{project.client} • {project.id}</p>
                                    </div>
                                </div>

                                <div className="hidden md:grid grid-cols-3 gap-12 text-center">
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Milestones</p>
                                        <div className="flex items-center justify-center gap-1.5 font-bold">
                                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                            {project.milestones}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Escrow</p>
                                        <p className="font-black text-gray-900">{project.escrow}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Status</p>
                                        <Badge
                                            variant="outline"
                                            className={`rounded-full px-3 ${project.status === 'Healthy' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                                    project.status === 'At Risk' ? 'bg-red-50 text-red-600 border-red-100' :
                                                        'bg-blue-50 text-blue-600 border-blue-100'
                                                }`}
                                        >
                                            {project.status}
                                        </Badge>
                                    </div>
                                </div>

                                <Button size="sm" variant="outline" className="rounded-xl font-bold">Manage</Button>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
                {/* Critical Alerts */}
                <Card className="border-red-100 dark:border-red-900">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-red-600">
                            <AlertTriangle className="h-5 w-5" />
                            Critical Alerts
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {alerts.map(alert => (
                                <div key={alert.id} className="flex items-start gap-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                                    <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5" />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-red-900 dark:text-red-200">{alert.message}</p>
                                        <p className="text-xs text-red-500 mt-1">{alert.time}</p>
                                    </div>
                                </div>
                            ))}
                            {alerts.length === 0 && <p className="text-gray-500">No active alerts.</p>}
                        </div>
                    </CardContent>
                </Card>

                {/* Infrastructure */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Server className="h-5 w-5 text-gray-500" />
                            Infrastructure
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Cloud className="h-4 w-4 text-blue-500" />
                                    <span className="text-sm font-medium">Supabase Database</span>
                                </div>
                                <Badge variant="success">Healthy</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Server className="h-4 w-4 text-purple-500" />
                                    <span className="text-sm font-medium">Edge Functions</span>
                                </div>
                                <Badge variant="success">Operational</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Activity className="h-4 w-4 text-orange-500" />
                                    <span className="text-sm font-medium">Stripe Webhooks</span>
                                </div>
                                <Badge variant="success">Listening</Badge>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
