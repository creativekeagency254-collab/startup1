'use client';

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, MapPin, DollarSign, Clock, Filter, Briefcase } from 'lucide-react';

export default function DeveloperJobs() {
    const jobs = [
        {
            id: 1,
            title: 'Full Stack React Native Developer',
            client: 'FinTech Startup',
            budget: 'Ksh 150k - 250k',
            type: 'Fixed Price',
            posted: '2h ago',
            tags: ['React Native', 'TypeScript', 'Node.js'],
            verified: true
        },
        {
            id: 2,
            title: 'E-commerce UI/UX Redesign',
            client: 'Fashion Brand',
            budget: 'Ksh 80k - 120k',
            type: 'Fixed Price',
            posted: '5h ago',
            tags: ['Figma', 'UI Design', 'Shopify'],
            verified: true
        },
        {
            id: 3,
            title: 'Python Backend Engineer for AI App',
            client: 'Data Systems Inc',
            budget: 'Ksh 300k - 500k',
            type: 'Contract',
            posted: '1d ago',
            tags: ['Python', 'Django', 'AI/ML'],
            verified: false
        },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Explore Jobs</h1>
                    <p className="text-gray-500">Find your next project from verified clients.</p>
                </div>

                {/* Search Bar */}
                <div className="flex gap-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                        <Input placeholder="Search by skill, title, or keyword..." className="pl-10 h-10" />
                    </div>
                    <Button variant="outline" className="gap-2 h-10">
                        <Filter className="h-4 w-4" /> Filters
                    </Button>
                    <Button className="h-10">Search</Button>
                </div>
            </div>

            <div className="grid gap-6">
                {jobs.map((job) => (
                    <Card key={job.id} className="hover:border-gray-400 transition-colors cursor-pointer group">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start">
                                <div className="space-y-1">
                                    <h3 className="font-semibold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
                                        {job.title}
                                    </h3>
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <span className="font-medium text-gray-700">{job.client}</span>
                                        {job.verified && (
                                            <Badge variant="success" className="h-5 px-1.5 text-[10px]">Verified</Badge>
                                        )}
                                        <span>•</span>
                                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {job.posted}</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-gray-900">{job.budget}</div>
                                    <div className="text-xs text-gray-500">{job.type}</div>
                                </div>
                            </div>

                            <div className="mt-4 flex flex-wrap gap-2">
                                {job.tags.map(tag => (
                                    <Badge key={tag} variant="secondary" className="bg-gray-100 text-gray-600 hover:bg-gray-200">
                                        {tag}
                                    </Badge>
                                ))}
                            </div>

                            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                    <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> Remote</span>
                                    <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" /> Intermediate</span>
                                </div>
                                <Button size="sm">Apply Now</Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
