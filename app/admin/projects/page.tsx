'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Filter, FolderOpen, StopCircle, ArrowRight, Flag } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ProjectInspector } from '@/components/admin/ProjectInspector';
import { useState } from 'react';
import { CircularProgress } from '@/components/ui/circular-progress';

export default function AdminProjects() {
    const [inspectorProject, setInspectorProject] = useState<any>(null);

    const projects = [
        { id: '101', title: 'E-commerce Mobile App', client: 'TechStart Inc.', dev: 'Dev Agency X', status: 'Active', value: 'Ksh 450,000', progress: 65 },
        { id: '102', title: 'Corporate Website', client: 'Alpha Corp', dev: 'Freelancer Bob', status: 'Pending Review', value: 'Ksh 120,000', progress: 90 },
        { id: '103', title: 'Data Analysis Tool', client: 'Data Systems', dev: 'Code Wizards', status: 'Active', value: 'Ksh 300,000', progress: 20 },
        { id: '104', title: 'Logo Design', client: 'Startup Y', dev: 'Unassigned', status: 'Open', value: 'Ksh 25,000', progress: 0 },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Project Management</h1>
                    <p className="text-gray-500">Oversee all active projects and intervene if necessary.</p>
                </div>
                <div className="flex gap-2">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                        <Input type="search" placeholder="Search projects..." className="pl-9 w-[200px]" />
                    </div>
                    <Button variant="outline">
                        <Filter className="h-4 w-4 mr-2" /> Filter
                    </Button>
                </div>
            </div>

            <Card>
                <CardContent className="p-0">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
                            <tr>
                                <th className="p-4 pl-6">Project Name</th>
                                <th className="p-4">Client</th>
                                <th className="p-4">Developer</th>
                                <th className="p-4">Value</th>
                                <th className="p-4">Progress</th>
                                <th className="p-4">Status</th>
                                <th className="p-4 text-right pr-6">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {projects.map((project) => (
                                <tr key={project.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="p-4 pl-6 font-medium text-gray-900">
                                        {project.title}
                                        <span className="block text-xs text-gray-400 font-normal mt-0.5">ID: #{project.id}</span>
                                    </td>
                                    <td className="p-4 text-gray-600">{project.client}</td>
                                    <td className="p-4 text-gray-600 italic">
                                        {project.dev === 'Unassigned' ? <span className="text-gray-400">Not assigned</span> : project.dev}
                                    </td>
                                    <td className="p-4 font-bold">{project.value}</td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <CircularProgress progress={project.progress} size={40} />
                                            <span className="text-xs text-gray-500 font-bold">{project.progress}%</span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <Badge variant="outline" className={
                                            project.status === 'Active' ? 'text-blue-600 border-blue-200 bg-blue-50' :
                                                project.status === 'Open' ? 'text-gray-600 border-gray-200 bg-gray-50' :
                                                    'text-orange-600 border-orange-200 bg-orange-50'
                                        }>
                                            {project.status}
                                        </Badge>
                                    </td>
                                    <td className="p-4 text-right pr-6">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="sm">Manage</Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem className="gap-2" onClick={() => setInspectorProject(project)}>
                                                    <FolderOpen className="h-4 w-4" /> View Details
                                                </DropdownMenuItem>
                                                <DropdownMenuItem className="gap-2">
                                                    <Flag className="h-4 w-4" /> Flag for Review
                                                </DropdownMenuItem>
                                                <div className="h-px bg-gray-100 my-1" />
                                                <DropdownMenuItem className="gap-2 text-red-600 focus:text-red-600 focus:bg-red-50">
                                                    <StopCircle className="h-4 w-4" /> Terminate Project
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </CardContent>
            </Card>

            <ProjectInspector
                isOpen={inspectorProject !== null}
                onClose={() => setInspectorProject(null)}
                project={inspectorProject}
            />
        </div>
    );
}
