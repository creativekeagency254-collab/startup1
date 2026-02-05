'use client';

import React, { useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Copy,
    MessageSquare,
    Mail,
    QrCode,
    Check,
    Smartphone,
    Share2,
    UserPlus
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ShareProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
    profileName: string;
    profileId: string;
    referralCode?: string;
}

export default function ShareProfileModal({
    isOpen,
    onClose,
    profileName,
    profileId,
    referralCode
}: ShareProfileModalProps) {
    const [copied, setCopied] = useState(false);
    const [shareUrl, setShareUrl] = useState('');
    const [intakeUrl, setIntakeUrl] = useState('');

    React.useEffect(() => {
        if (typeof window !== 'undefined') {
            setShareUrl(`${window.location.origin}/profile/${profileId}`);
            setIntakeUrl(`${window.location.origin}/intake/new?ref=${profileId}`);
        }
    }, [profileId]);

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const shareOptions = [
        {
            name: 'WhatsApp',
            icon: <MessageSquare className="h-5 w-5" />,
            color: 'bg-[#25D366]',
            action: () => {
                const text = `Hi! I'd love to collaborate with you on your next build. Check out my profile and previous work on Creative.ke here: ${shareUrl}`;
                window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
            }
        },
        {
            name: 'Email',
            icon: <Mail className="h-5 w-5" />,
            color: 'bg-blue-600',
            action: () => {
                const subject = "Project Collaboration — Creative.ke Profile";
                const body = `Hi,\n\nI'm sharing my professional profile and portfolio with you on Creative.ke. You can view my case studies, verified status, and book a kickoff meeting directly here:\n\n${shareUrl}\n\nLooking forward to hearing from you!`;
                window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank');
            }
        },
        {
            name: 'SMS',
            icon: <Smartphone className="h-5 w-5" />,
            color: 'bg-black',
            action: () => window.open(`sms:?body=Check out my profile on Creative.ke: ${shareUrl}`, '_blank')
        }
    ];

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] border-white/10 bg-[#0a0a0c]/80 backdrop-blur-2xl shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] p-8 text-white border">
                <DialogHeader className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
                            <Share2 className="h-6 w-6 text-blue-400" />
                        </div>
                        <div className="text-left">
                            <DialogTitle className="text-2xl font-black text-white">Share Profile</DialogTitle>
                            <DialogDescription className="text-gray-400 font-medium">
                                Invite clients to view your portfolio and start a project.
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                <div className="py-8 space-y-10">
                    {/* Quick Share Links */}
                    <div className="grid grid-cols-3 gap-6">
                        {shareOptions.map((option) => (
                            <button
                                key={option.name}
                                onClick={option.action}
                                className="flex flex-col items-center gap-3 group"
                            >
                                <div className={`p-5 rounded-3xl ${option.color} text-white transition-all duration-300 group-active:scale-95`}>
                                    {option.icon}
                                </div>
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] group-hover:text-white transition-colors">{option.name}</span>
                            </button>
                        ))}
                    </div>

                    <div className="space-y-4">
                        <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Public Profile Link</Label>
                        <div className="flex gap-2">
                            <div className="relative flex-1">
                                <Input
                                    readOnly
                                    value={shareUrl}
                                    className="h-14 bg-white/5 border-white/10 rounded-2xl pr-14 font-medium text-sm text-gray-300 backdrop-blur-md focus-visible:ring-blue-500/50"
                                />
                                <Button
                                    size="icon"
                                    variant="ghost"
                                    onClick={() => handleCopy(shareUrl)}
                                    className="absolute right-2 top-2 h-10 w-10 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl"
                                >
                                    {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 bg-blue-500/10 rounded-[2rem] border border-blue-500/20 backdrop-blur-md space-y-5 relative overflow-hidden group">
                        <div className="absolute -right-4 -bottom-4 bg-blue-500/10 h-24 w-24 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all" />

                        <div className="flex items-center justify-between relative z-10">
                            <div className="flex items-center gap-2">
                                <Badge className="bg-blue-600 text-white border-0 py-1 px-3 rounded-lg">Intake</Badge>
                                <span className="text-sm font-black text-blue-100 uppercase tracking-wider">Direct Access</span>
                            </div>
                            <QrCode className="h-5 w-5 text-blue-400" />
                        </div>

                        <p className="text-xs text-blue-200/80 leading-relaxed font-medium relative z-10">
                            Send this to clients ready to hire. Highlights the <strong className="text-white">43% security deposit</strong> and <strong className="text-white">110% refund guarantee</strong>.
                        </p>

                        <Button
                            variant="premium-3d"
                            className="w-full h-14"
                            onClick={() => handleCopy(intakeUrl)}
                        >
                            {copied ? 'Copied Intake Link!' : 'Copy Intake Link'}
                        </Button>
                    </div>

                    {referralCode && (
                        <div className="pt-2">
                            <div className="flex items-center justify-between p-5 bg-emerald-500/5 rounded-[2rem] border border-emerald-500/10 backdrop-blur-md">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                                        <UserPlus className="h-5 w-5 text-emerald-400" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500/60">Referral ID</p>
                                        <p className="font-black text-white tracking-widest">{referralCode}</p>
                                    </div>
                                </div>
                                <Button variant="premium-3d" size="sm" className="h-10 px-6" onClick={() => handleCopy(referralCode)}>
                                    Copy
                                </Button>
                            </div>
                        </div>
                    )}
                </div>

                <DialogFooter>
                    <Button variant="ghost" className="w-full h-12 rounded-xl font-black text-gray-500 hover:text-white hover:bg-white/5 transition-all text-xs uppercase tracking-[0.2em]" onClick={onClose}>
                        Dismiss
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
