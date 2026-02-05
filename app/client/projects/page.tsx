'use client';

import { ProjectList } from '@/components/dashboard/ProjectList';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Filter } from 'lucide-react';

export default function ProjectsPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Projects</h1>
                    <p className="text-gray-500">Manage your active development projects and escrow.</p>
                </div>
                <Button>+ New Project</Button>
            </div>

            <div className="flex items-center gap-4 bg-white p-4 rounded-card border shadow-sm">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
                    <Input placeholder="Search projects..." className="pl-9" />
                </div>
                <Button variant="outline" className="gap-2">
                    <Filter className="h-4 w-4" />
                    Filter
                </Button>
            </div>

            <ProjectList />
        </div>
    );
}
