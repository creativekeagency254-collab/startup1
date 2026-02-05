'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, ArrowUpRight, Clock, AlertCircle } from 'lucide-react';
import Link from 'next/link';

// Mock data - replace with Supabase data later
const projects = [
    {
        id: '1',
        title: 'E-commerce Mobile App',
        client: 'Acme Corp',
        status: 'In Progress',
        progress: 65,
        dueDate: 'Oct 24, 2026',
        escrowAmount: 'Ksh 450,000',
        nextMilestone: 'User Auth Module',
    },
    {
        id: '2',
        title: 'Fintech Dashboard Redesign',
        client: 'Starlight Finance',
        status: 'Pending Approval',
        progress: 90,
        dueDate: 'Sep 12, 2026',
        escrowAmount: 'Ksh 120,000',
        nextMilestone: 'Final Review',
    },
    {
        id: '3',
        title: 'Hospital Management System',
        client: 'HealthPlus',
        status: 'On Hold',
        progress: 30,
        dueDate: 'Nov 05, 2026',
        escrowAmount: 'Ksh 850,000',
        nextMilestone: 'Database Schema',
    }
];

export function ProjectList() {
    return (
        <Card className="col-span-3">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Projects</CardTitle>
                <Button variant="outline" size="sm" asChild>
                    <Link href="/client/projects">
                        View All <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    {projects.map((project) => (
                        <div key={project.id} className="flex items-center justify-between border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                            <div className="space-y-1">
                                <Link href={`/client/projects/${project.id}`} className="font-semibold hover:text-primary transition-colors">
                                    {project.title}
                                </Link>
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <span className="flex items-center gap-1">
                                        <Clock className="h-3 w-3" /> Due {project.dueDate}
                                    </span>
                                    <span>•</span>
                                    <span>{project.escrowAmount} in escrow</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-6">
                                <div className="text-right hidden sm:block">
                                    <div className="text-sm font-medium">{project.progress}%</div>
                                    <div className="w-24 h-1.5 bg-gray-100 rounded-full mt-1 overflow-hidden">
                                        <div
                                            className="h-full bg-primary rounded-full"
                                            style={{ width: `${project.progress}%` }}
                                        />
                                    </div>
                                </div>

                                <Badge variant={
                                    project.status === 'In Progress' ? 'default' :
                                        project.status === 'Pending Approval' ? 'warning' : 'default'
                                }>
                                    {project.status}
                                </Badge>

                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
