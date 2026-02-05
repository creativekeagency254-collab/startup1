'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Eye, Star } from 'lucide-react';

const projects = [
    {
        id: 1,
        title: "Modern FinTech Dashboard",
        category: "Web Application",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "A comprehensive dashboard for financial analytics with real-time data visualization.",
        link: "https://example.com/fintech"
    },
    {
        id: 2,
        title: "E-Commerce Mobile App",
        category: "Mobile Design",
        image: "https://images.unsplash.com/photo-1512428559087-560fa0dba79d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "Sleek mobile application design for a luxury fashion brand with AR try-on features.",
        link: "https://example.com/ecommerce"
    },
    {
        id: 3,
        title: "Corporate Identity Package",
        category: "Branding",
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "Complete rebranding covering logo, stationery, and digital presence for a tech startup.",
        link: "https://example.com/branding"
    },
    {
        id: 4,
        title: "SaaS Landing Page",
        category: "Marketing Site",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "High-conversion landing page designed for a B2B software solution.",
        link: "https://example.com/saas"
    },
    {
        id: 5,
        title: "Healthcare Portal",
        category: "Web Application",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "Secure patient portal for accessing medical records and scheduling appointments.",
        link: "https://example.com/health"
    },
    {
        id: 6,
        title: "Travel Booking Platform",
        category: "Platform",
        image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "User-friendly booking engine for flights and hotels with integrated itinerary planning.",
        link: "https://example.com/travel"
    }
];

export default function ClientShowcase() {
    return (
        <div className="min-h-screen bg-gray-50/50">
            <div className="px-6 pt-24 pb-12 max-w-[1600px] mx-auto space-y-8">

                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Project Showcase</h1>
                        <p className="text-gray-500 mt-2 max-w-2xl">
                            Explore a curated selection of our best work. Get inspired for your next project.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <Card key={project.id} className="group overflow-hidden border border-black shadow-md hover:shadow-2xl transition-all duration-500 bg-white">
                            {/* Image Container - Taller and Longer */}
                            <div className="relative h-[400px] overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover"
                                />

                                {/* Content Container - Always Visible & Settled */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                                    <div className="space-y-4">
                                        <Badge className="bg-white/20 text-white hover:bg-white/30 border-0 backdrop-blur-md w-fit">
                                            {project.category}
                                        </Badge>
                                        <h3 className="font-bold text-2xl text-white">
                                            {project.title}
                                        </h3>
                                        <p className="text-gray-200 text-sm line-clamp-2 leading-relaxed opacity-90">
                                            {project.description}
                                        </p>
                                        <Button
                                            className="w-full gap-2 bg-white text-black hover:bg-gray-100 border-none h-12 font-black uppercase text-xs tracking-widest rounded-xl"
                                            onClick={() => window.open(project.link, '_blank')}
                                        >
                                            View Project <ExternalLink className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
