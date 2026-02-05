'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
    User,
    Briefcase,
    Image as ImageIcon,
    Plus,
    Trash2,
    Save,
    Eye,
    MapPin,
    Code,
    Camera,
    Layout,
    ChevronRight,
    Star,
    Link as LinkIcon,
    Check
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';

interface PortfolioItem {
    id: string;
    title: string;
    outcome: string;
    value: number;
    img: string;
}

interface ProfileFormData {
    name: string;
    title: string;
    oneLiner: string;
    bio: string;
    location: string;
    avatarUrl: string;
    coverUrl: string;
    services: string[];
    portfolio: PortfolioItem[];
}

export default function ProfileBuilder() {
    const [activeTab, setActiveTab] = useState<'info' | 'visuals' | 'portfolio'>('info');
    const [formData, setFormData] = useState<ProfileFormData>({
        name: 'Aisha Mwangi',
        title: 'Commissioner — Enterprise Sales',
        oneLiner: 'I connect schools & SMEs with trusted dev teams across East Africa.',
        bio: 'With over 8 years of experience in the East African tech ecosystem...',
        location: 'Nairobi, Kenya',
        avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
        coverUrl: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1200&q=80',
        services: ['Lead generation', 'Sales meetings', 'Client onboarding'],
        portfolio: [
            {
                id: '1',
                title: 'School Portal - Kijiji Academy',
                outcome: 'Enrolled 200 students in 3 months',
                value: 5500,
                img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80'
            }
        ]
    });

    const [newService, setNewService] = useState('');

    const addService = () => {
        if (newService && !formData.services.includes(newService)) {
            setFormData({ ...formData, services: [...formData.services, newService] });
            setNewService('');
        }
    };

    const removeService = (service: string) => {
        setFormData({ ...formData, services: formData.services.filter(s => s !== service) });
    };

    const addPortfolioItem = () => {
        const newItem: PortfolioItem = {
            id: Math.random().toString(36).substr(2, 9),
            title: 'New Project',
            outcome: 'Successful delivery',
            value: 0,
            img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400'
        };
        setFormData({ ...formData, portfolio: [...formData.portfolio, newItem] });
    };

    const removePortfolioItem = (id: string) => {
        setFormData({ ...formData, portfolio: formData.portfolio.filter(item => item.id !== id) });
    };

    const [copied, setCopied] = useState(false);
    const [publicUrl, setPublicUrl] = useState('');

    React.useEffect(() => {
        if (typeof window !== 'undefined') {
            setPublicUrl(`${window.location.origin}/profile/dev_12345`);
        }
    }, []);

    const handleCopyLink = () => {
        navigator.clipboard.writeText(publicUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="space-y-10">
            {/* Header / Selector */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-3xl font-black tracking-tight text-gray-900 uppercase italic">Build Your Profile</h1>
                    <p className="text-gray-500 font-medium">Customize how clients see your professional brand.</p>
                </div>
                <div className="flex gap-3 bg-gray-100 p-1.5 rounded-2xl border border-gray-200">
                    <button
                        onClick={() => setActiveTab('info')}
                        className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${activeTab === 'info' ? 'bg-white text-black' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                        Info
                    </button>
                    <button
                        onClick={() => setActiveTab('visuals')}
                        className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${activeTab === 'visuals' ? 'bg-white text-black' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                        Visuals
                    </button>
                    <button
                        onClick={() => setActiveTab('portfolio')}
                        className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${activeTab === 'portfolio' ? 'bg-white text-black' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                        Portfolio
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Left: Editor */}
                <div className="lg:col-span-8 space-y-8">
                    {activeTab === 'info' && (
                        <Card className="rounded-[2.5rem] border-0 shadow-2xl p-4 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <CardContent className="p-8 space-y-10">
                                <div className="space-y-6">
                                    <h3 className="text-xl font-black flex items-center gap-2">
                                        <User className="h-5 w-5 text-blue-500" />
                                        Primary Identity
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Professional Name</Label>
                                            <Input
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="h-12 bg-gray-50 border-gray-200 rounded-xl font-medium focus-visible:ring-blue-500/50"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Headline / Title</Label>
                                            <Input
                                                value={formData.title}
                                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                                className="h-12 bg-gray-50 border-gray-200 rounded-xl font-medium focus-visible:ring-blue-500/50"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">The One-Liner (Shown in Hero)</Label>
                                        <Input
                                            value={formData.oneLiner}
                                            onChange={(e) => setFormData({ ...formData, oneLiner: e.target.value })}
                                            className="h-12 bg-gray-50 border-gray-200 rounded-xl font-medium focus-visible:ring-blue-500/50"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Professional Biography</Label>
                                        <Textarea
                                            value={formData.bio}
                                            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                            className="min-h-[150px] bg-gray-50 border-gray-200 rounded-2xl p-4 font-medium focus-visible:ring-blue-500/50 resize-none"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Location</Label>
                                        <div className="relative">
                                            <MapPin className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                                            <Input
                                                value={formData.location}
                                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                                className="h-12 bg-gray-50 border-gray-200 rounded-xl pl-12 font-medium focus-visible:ring-blue-500/50"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6 pt-6 border-t border-gray-100">
                                    <h3 className="text-xl font-black flex items-center gap-2">
                                        <Code className="h-5 w-5 text-blue-500" />
                                        Services & Skills
                                    </h3>
                                    <div className="flex flex-wrap gap-2 min-h-[50px] p-4 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                                        {formData.services.map(service => (
                                            <Badge key={service} variant="secondary" className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 gap-2 font-bold group">
                                                {service}
                                                <button onClick={() => removeService(service)} className="text-gray-400 hover:text-red-500 transition-colors">
                                                    <Trash2 className="h-3 w-3" />
                                                </button>
                                            </Badge>
                                        ))}
                                        <div className="flex gap-2 w-full mt-4">
                                            <Input
                                                placeholder="Add a service (e.g. Lead Gen, React, Python)"
                                                value={newService}
                                                onChange={(e) => setNewService(e.target.value)}
                                                onKeyPress={(e) => e.key === 'Enter' && addService()}
                                                className="h-10 bg-white border-gray-200 rounded-lg flex-1"
                                            />
                                            <Button onClick={addService} size="sm" variant="outline" className="h-10 px-4 rounded-lg">
                                                <Plus className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {activeTab === 'visuals' && (
                        <Card className="rounded-[2.5rem] border-0 shadow-2xl p-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <CardContent className="p-8 space-y-10">
                                <div className="space-y-8">
                                    <h3 className="text-xl font-black flex items-center gap-2">
                                        <Camera className="h-5 w-5 text-blue-500" />
                                        Profile Imagery
                                    </h3>

                                    <div className="space-y-4">
                                        <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Avatar Photo</Label>
                                        <div className="flex items-center gap-8 p-6 bg-gray-50 rounded-[2rem] border border-gray-200">
                                            <div className="relative">
                                                <Avatar className="h-32 w-32 border-[6px] border-white shadow-xl relative">
                                                    <AvatarImage src={formData.avatarUrl} className="object-cover" />
                                                    <AvatarFallback>AM</AvatarFallback>
                                                </Avatar>
                                                <button className="absolute bottom-0 right-0 bg-black text-white p-2 rounded-full border-4 border-white hover:bg-gray-900 transition-colors">
                                                    <Camera className="h-4 w-4" />
                                                </button>
                                            </div>
                                            <div className="space-y-3 flex-1">
                                                <p className="text-sm font-bold text-gray-700">Display Picture</p>
                                                <p className="text-xs text-gray-500 leading-relaxed">Square image recommended. High resolution, professional, face-forward.</p>
                                                <Input
                                                    placeholder="Paste Image URL"
                                                    value={formData.avatarUrl}
                                                    onChange={(e) => setFormData({ ...formData, avatarUrl: e.target.value })}
                                                    className="h-10 bg-white border-gray-200 rounded-lg text-xs"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4 pt-6 border-t border-gray-100">
                                        <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Cover / Hero Image</Label>
                                        <div className="space-y-4">
                                            <div className="relative h-48 w-full rounded-[2rem] overflow-hidden shadow-xl">
                                                <img src={formData.coverUrl} className="w-full h-full object-cover" />
                                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                                    <Button variant="premium-3d" size="sm" className="h-10 px-6 rounded-2xl">
                                                        <ImageIcon className="h-4 w-4 mr-2" /> Change Cover
                                                    </Button>
                                                </div>
                                            </div>
                                            <Input
                                                placeholder="Paste Cover Image URL"
                                                value={formData.coverUrl}
                                                onChange={(e) => setFormData({ ...formData, coverUrl: e.target.value })}
                                                className="h-10 bg-gray-50 border-gray-200 rounded-xl text-xs"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-6 pt-10 border-t border-gray-100">
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-xl font-black flex items-center gap-2">
                                                <Layout className="h-5 w-5 text-blue-500" />
                                                Media Library
                                            </h3>
                                            <Badge variant="outline" className="text-[10px] font-black uppercase tracking-wider">
                                                {formData.portfolio.length + 2} Assets
                                            </Badge>
                                        </div>
                                        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4">
                                            {/* Avatar Asset */}
                                            <div className="aspect-square rounded-2xl overflow-hidden border-2 border-blue-500 bg-gray-100 relative group">
                                                <img src={formData.avatarUrl} className="w-full h-full object-cover" />
                                                <div className="absolute inset-x-0 bottom-0 bg-black/60 p-2">
                                                    <p className="text-[8px] font-black text-white uppercase text-center">Avatar</p>
                                                </div>
                                            </div>
                                            {/* Cover Asset */}
                                            <div className="aspect-square rounded-2xl overflow-hidden border border-gray-200 bg-gray-100 relative">
                                                <img src={formData.coverUrl} className="w-full h-full object-cover" />
                                                <div className="absolute inset-x-0 bottom-0 bg-black/40 p-2">
                                                    <p className="text-[8px] font-black text-white uppercase text-center">Cover</p>
                                                </div>
                                            </div>
                                            {/* Portfolio Assets */}
                                            {formData.portfolio.map((item, i) => (
                                                <div key={item.id} className="aspect-square rounded-2xl overflow-hidden border border-gray-200 bg-gray-100 relative">
                                                    <img src={item.img} className="w-full h-full object-cover" />
                                                    <div className="absolute inset-x-0 bottom-0 bg-black/40 p-2">
                                                        <p className="text-[8px] font-black text-white uppercase text-center truncate">Project {i + 1}</p>
                                                    </div>
                                                </div>
                                            ))}
                                            {/* Placeholder for new uploads */}
                                            <button className="aspect-square rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
                                                <Plus className="h-5 w-5 text-gray-400" />
                                                <span className="text-[8px] font-black text-gray-400 uppercase">Add Media</span>
                                            </button>
                                        </div>
                                        <p className="text-xs text-gray-500 italic">"Centralized view of all public assets used across your profile."</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {activeTab === 'portfolio' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="flex items-center justify-between px-2">
                                <h3 className="text-xl font-black flex items-center gap-2">
                                    <Layout className="h-5 w-5 text-blue-500" />
                                    Portfolio Showcase
                                </h3>
                                <Button variant="premium-3d" size="sm" className="h-10 px-4" onClick={addPortfolioItem}>
                                    <Plus className="h-4 w-4 mr-2" /> Add Project
                                </Button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {formData.portfolio.map((item, index) => (
                                    <Card key={item.id} className="rounded-[2rem] border-0 shadow-xl overflow-hidden group">
                                        <div className="relative h-48 overflow-hidden">
                                            <img src={item.img} className="w-full h-full object-cover" />
                                            <div className="absolute top-4 right-4">
                                                <Button
                                                    variant="destructive"
                                                    size="icon"
                                                    className="h-8 w-8 rounded-full border-2 border-white/20"
                                                    onClick={() => removePortfolioItem(item.id)}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                        <CardContent className="p-6 space-y-4 bg-[#f8fafc]">
                                            <div className="space-y-2">
                                                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Project Title</Label>
                                                <Input
                                                    value={item.title}
                                                    onChange={(e) => {
                                                        const newPortfolio = [...formData.portfolio];
                                                        newPortfolio[index].title = e.target.value;
                                                        setFormData({ ...formData, portfolio: newPortfolio });
                                                    }}
                                                    className="h-10 bg-white border-gray-200 rounded-lg font-bold"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Impact / Outcome</Label>
                                                <Input
                                                    value={item.outcome}
                                                    onChange={(e) => {
                                                        const newPortfolio = [...formData.portfolio];
                                                        newPortfolio[index].outcome = e.target.value;
                                                        setFormData({ ...formData, portfolio: newPortfolio });
                                                    }}
                                                    className="h-10 bg-white border-gray-200 rounded-lg text-sm"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Value (Ksh)</Label>
                                                    <Input
                                                        type="number"
                                                        value={item.value}
                                                        onChange={(e) => {
                                                            const newPortfolio = [...formData.portfolio];
                                                            newPortfolio[index].value = parseInt(e.target.value);
                                                            setFormData({ ...formData, portfolio: newPortfolio });
                                                        }}
                                                        className="h-10 bg-white border-gray-200 rounded-lg font-bold"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Project Image URL</Label>
                                                    <Input
                                                        value={item.img}
                                                        onChange={(e) => {
                                                            const newPortfolio = [...formData.portfolio];
                                                            newPortfolio[index].img = e.target.value;
                                                            setFormData({ ...formData, portfolio: newPortfolio });
                                                        }}
                                                        className="h-10 bg-white border-gray-200 rounded-lg text-[10px]"
                                                    />
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right: Summary & Action */}
                <div className="lg:col-span-4 relative">
                    <div className="sticky top-32 space-y-6">
                        <Card className="rounded-[2.5rem] border-white/10 bg-[#0a0a0c] text-white shadow-2xl p-8 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                <Star className="h-24 w-24 fill-white" />
                            </div>
                            <div className="space-y-8 relative z-10">
                                <div className="space-y-2">
                                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400">Platform Preview</p>
                                    <h3 className="text-2xl font-black italic">Live Snapshot</h3>
                                </div>

                                <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                                    <Avatar className="h-12 w-12 border-2 border-white/10">
                                        <AvatarImage src={formData.avatarUrl} className="object-cover" />
                                        <AvatarFallback>AM</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 overflow-hidden">
                                        <p className="font-black truncate">{formData.name}</p>
                                        <p className="text-[10px] font-medium text-gray-400 truncate">{formData.title}</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between text-xs px-2">
                                        <span className="text-gray-500 font-bold">Completeness</span>
                                        <span className="text-emerald-400 font-black italic">94%</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full w-[94%] bg-gradient-to-r from-blue-500 to-emerald-500" />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <Button variant="premium-3d" className="w-full h-14 text-lg bg-blue-600 border-blue-400">
                                        <Save className="h-5 w-5 mr-3" /> Save Changes
                                    </Button>
                                    <div className="grid grid-cols-2 gap-3">
                                        <Link href={publicUrl} target="_blank" className="w-full">
                                            <Button variant="ghost" className="w-full h-12 text-white/60 hover:text-white font-bold text-[10px] uppercase tracking-widest px-0 rounded-xl">
                                                <Eye className="h-4 w-4 mr-2" /> Preview
                                            </Button>
                                        </Link>
                                        <Button
                                            variant="ghost"
                                            onClick={handleCopyLink}
                                            className="w-full h-12 text-white/60 hover:text-white font-bold text-[10px] uppercase tracking-widest px-0"
                                        >
                                            {copied ? <Check className="h-4 w-4 mr-2 text-emerald-400" /> : <LinkIcon className="h-4 w-4 mr-2" />}
                                            {copied ? 'Copied!' : 'Invite Link'}
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Tip Card */}
                        <div className="p-6 bg-blue-600/5 rounded-3xl border border-blue-500/10 flex items-start gap-4">
                            <Star className="h-5 w-5 text-blue-500 shrink-0 mt-1" />
                            <p className="text-xs text-gray-600 font-medium leading-relaxed">
                                <strong className="text-blue-900">Pro Tip:</strong> Profiles with at least 3 portfolio items receive <span className="text-blue-600 font-black">4x more</span> direct intake requests.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
