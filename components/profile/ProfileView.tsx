'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
    CheckCircle2,
    MapPin,
    Clock,
    MessageSquare,
    Share2,
    Star,
    Calendar,
    ShieldCheck,
    TrendingUp,
    ExternalLink,
    ChevronRight,
    UserCheck,
    Smartphone
} from 'lucide-react';

interface ProfileData {
    profileId: string;
    type: 'commissioner' | 'developer';
    name: string;
    title: string;
    avatarUrl: string;
    coverUrl: string;
    oneLiner: string;
    bio: string;
    roles: string[];
    services: string[];
    languages: string[];
    location: string;
    responseTimeHours: number;
    rating: number;
    projectsClosed: number;
    avgDealSize: number;
    verification: {
        idVerified: boolean;
        phoneVerified: boolean;
        platformVetted: boolean;
    };
    portfolio: Array<{
        id: string;
        title: string;
        outcome: string;
        value: number;
        img: string;
    }>;
    availability: {
        calendarConnected: boolean;
        nextOpenSlots: string[];
    };
}

import ShareProfileModal from '@/components/shared/ShareProfileModal';

interface ProfileViewProps {
    profile: ProfileData;
    theme: 'light' | 'glass';
}

export default function ProfileView({ profile, theme }: ProfileViewProps) {
    const [isShareModalOpen, setIsShareModalOpen] = React.useState(false);
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    const isGlass = theme === 'glass';

    const baseClasses = isGlass
        ? 'text-white'
        : 'text-gray-900';

    const cardClasses = isGlass
        ? 'bg-white/5 backdrop-blur-xl border-white/10 shadow-2xl'
        : 'bg-white border-gray-100 shadow-sm';

    return (
        <div className={`space-y-8 ${baseClasses}`}>
            {/* Hero Section */}
            <div className="relative rounded-3xl overflow-hidden min-h-[400px] flex flex-col justify-end">
                {/* Cover Image */}
                <div className="absolute inset-0 z-0">
                    <img
                        src={profile.coverUrl}
                        alt="Cover"
                        className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 ${isGlass ? 'bg-gradient-to-t from-[#0a0a0c] via-black/40' : 'bg-gradient-to-t from-gray-900/80 via-transparent'}`} />
                </div>

                {/* Hero Content */}
                <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-end justify-between gap-8">
                    <div className="flex flex-col md:flex-row items-start md:items-end gap-6 w-full">
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full blur opacity-40"></div>
                            <Avatar className="h-32 w-32 border-[6px] border-[#0a0a0c] shadow-2xl relative">
                                <AvatarImage src={profile.avatarUrl} className="object-cover" />
                                <AvatarFallback className="text-2xl font-black bg-gray-900 text-white">AM</AvatarFallback>
                            </Avatar>
                            <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-2 border-[4px] border-[#0a0a0c] shadow-xl">
                                <CheckCircle2 className="h-5 w-5" />
                            </div>
                        </div>

                        <div className="flex-1 space-y-3">
                            <div className="flex flex-wrap items-center gap-3">
                                <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white">{profile.name}</h1>
                                <div className="flex gap-2">
                                    {profile.verification.idVerified && (
                                        <Badge variant="secondary" className="bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm gap-1 px-3 py-1">
                                            <UserCheck className="h-3 w-3" /> ID Verified
                                        </Badge>
                                    )}
                                    {profile.verification.platformVetted && (
                                        <Badge variant="secondary" className="bg-blue-500/20 text-blue-400 border-blue-500/30 gap-1 px-3 py-1">
                                            <ShieldCheck className="h-3 w-3" /> Top Performer
                                        </Badge>
                                    )}
                                </div>
                            </div>
                            <p className="text-xl font-medium text-gray-200">{profile.title}</p>
                            <p className="text-gray-300 max-w-2xl italic">"{profile.oneLiner}"</p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                        <Button variant="premium-3d" className="h-14 px-10 text-lg">
                            Request Meeting
                        </Button>
                        <Button
                            variant="premium-3d"
                            className="h-14 px-8 flex gap-2"
                            onClick={() => setIsShareModalOpen(true)}
                        >
                            <Share2 className="h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </div>

            <ShareProfileModal
                isOpen={isShareModalOpen}
                onClose={() => setIsShareModalOpen(false)}
                profileName={profile.name}
                profileId={profile.profileId}
            />

            {/* Stats Bar */}
            <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 p-6 md:p-10 rounded-3xl ${cardClasses}`}>
                <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Rating</p>
                    <div className="flex items-center gap-2">
                        <Star className="h-6 w-6 text-amber-400 fill-amber-400" />
                        <span className="text-3xl font-black">{profile.rating}</span>
                    </div>
                </div>
                <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Value Closed</p>
                    <div className="flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-emerald-500" />
                        <span className="text-3xl font-black">Ksh {profile.avgDealSize.toLocaleString()}+</span>
                    </div>
                </div>
                <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Response</p>
                    <div className="flex items-center gap-2">
                        <Clock className="h-6 w-6 text-blue-400" />
                        <span className="text-3xl font-black">&lt;{profile.responseTimeHours}h</span>
                    </div>
                </div>
                <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Location</p>
                    <div className="flex items-center gap-2">
                        <MapPin className="h-6 w-6 text-red-400" />
                        <span className="text-3xl font-black truncate">{profile.location.split(',')[0]}</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Bio & Portfolio */}
                <div className="lg:col-span-2 space-y-8">
                    <Card className={`rounded-3xl border-0 overflow-hidden ${cardClasses}`}>
                        <CardContent className="p-8 md:p-10 space-y-6">
                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                About Me
                            </h2>
                            <p className={`text-lg leading-relaxed ${isGlass ? 'text-gray-300' : 'text-gray-600'}`}>
                                {profile.bio}
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {profile.services.map(service => (
                                    <Badge key={service} variant="outline" className={`${isGlass ? 'border-white/10 text-gray-300' : 'border-gray-200 text-gray-600'} px-4 py-2 rounded-full`}>
                                        {service}
                                    </Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <div className="space-y-6">
                        <h2 className="text-3xl font-black tracking-tight flex items-center gap-3">
                            Portfolio
                            <Badge className="bg-blue-50 text-blue-600 border-blue-100 rounded-lg">Featured Projects</Badge>
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {profile.portfolio.map(item => (
                                <div key={item.id} className={`group cursor-pointer rounded-[2rem] overflow-hidden border transition-all ${isGlass ? 'bg-white/5 border-white/10' : 'bg-white border-gray-100'} shadow-xl`}>
                                    <div className="relative h-60 overflow-hidden">
                                        <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 border-[8px] border-black/10" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                                        <div className="absolute bottom-5 left-5 right-5">
                                            <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mb-2">Outcome</p>
                                            <p className="text-white text-lg font-black leading-tight line-clamp-2">{item.outcome}</p>
                                        </div>
                                    </div>
                                    <div className="p-6 space-y-3">
                                        <h3 className="text-xl font-bold flex items-center justify-between">
                                            {item.title}
                                            <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
                                        </h3>
                                        <div className="flex items-center justify-between pt-2 border-t border-white/5">
                                            <span className="text-xs text-gray-400 font-bold uppercase">Estimated Value</span>
                                            <span className="text-sm font-black text-emerald-400">Ksh {item.value.toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column - Booking & Trust */}
                <div className="space-y-8">
                    {/* Booking Card */}
                    <Card className={`rounded-3xl border-0 overflow-hidden ${cardClasses} ring-2 ring-blue-500/20`}>
                        <div className="bg-blue-600 p-8 text-white relative overflow-hidden">
                            <Calendar className="absolute -right-4 -bottom-4 h-32 w-32 text-white/10" />
                            <h3 className="text-2xl font-bold mb-2">Book a Session</h3>
                            <p className="text-blue-100 text-sm">Select a convenient time for a 30-min kickoff meeting.</p>
                        </div>
                        <CardContent className="p-8 space-y-6">
                            <div className="space-y-4">
                                {profile.availability.nextOpenSlots.map((slot, i) => (
                                    <div key={i} className={`flex items-center justify-between p-4 rounded-2xl border transition-colors cursor-pointer ${isGlass ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-gray-50 border-gray-100 hover:bg-gray-100'}`}>
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 rounded-xl ${isGlass ? 'bg-white/10' : 'bg-white shadow-sm'}`}>
                                                <Clock className="h-4 w-4 text-blue-500" />
                                            </div>
                                            <span className="text-sm font-bold">
                                                {mounted ? new Date(slot).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}
                                            </span>
                                        </div>
                                        <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">Available</Badge>
                                    </div>
                                ))}
                            </div>
                            <Button variant="premium-3d" className="w-full h-14 text-lg">
                                Book Kickoff Meeting
                            </Button>
                            <p className="text-center text-xs text-gray-500 font-medium">No credit card required to book.</p>
                        </CardContent>
                    </Card>

                    {/* Verification Center */}
                    <Card className={`rounded-3xl border-0 overflow-hidden ${cardClasses}`}>
                        <CardContent className="p-8 space-y-6">
                            <h3 className="text-lg font-bold flex items-center gap-2">
                                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                                Trust Center
                            </h3>
                            <div className="space-y-5">
                                <div className="flex items-center gap-4">
                                    <div className={`p-3 rounded-2xl ${isGlass ? 'bg-white/5' : 'bg-emerald-50'}`}>
                                        <UserCheck className="h-5 w-5 text-emerald-500" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold">Identity Verified</p>
                                        <p className="text-xs text-gray-500">Government-issued ID checked</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className={`p-3 rounded-2xl ${isGlass ? 'bg-white/5' : 'bg-emerald-50'}`}>
                                        <Smartphone className="h-5 w-5 text-emerald-500" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold">Phone Verified</p>
                                        <p className="text-xs text-gray-500">+254 • • • • 6 7 2</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className={`p-3 rounded-2xl ${isGlass ? 'bg-white/5' : 'bg-emerald-50'}`}>
                                        <ShieldCheck className="h-5 w-5 text-emerald-500" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold">Background Checked</p>
                                        <p className="text-xs text-gray-500">Verified by platform anti-fraud</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Footer CTA */}
            <div className={`p-10 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-8 ${isGlass ? 'bg-blue-900/40 border border-blue-500/20' : 'bg-blue-50 border border-blue-100'}`}>
                <div className="space-y-2 text-center md:text-left">
                    <h3 className={`text-3xl font-black ${isGlass ? 'text-white' : 'text-blue-950'}`}>Ready to build your portal?</h3>
                    <p className={`${isGlass ? 'text-blue-200' : 'text-blue-700'} font-medium`}>Aisha Mwangi can help you scope the project and hire the best dev team.</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-6 w-full md:w-auto items-center">
                    <Button variant="premium-3d" className="h-20 px-12 text-2xl">
                        Start Project Now
                    </Button>
                    <div className="flex flex-col items-center justify-center p-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 mb-1">Payable Now</span>
                        <span className="text-xl font-black text-white">43% Deposit</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
