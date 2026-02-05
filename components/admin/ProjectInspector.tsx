import React from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    CheckCircle2,
    Clock,
    Link as LinkIcon,
    Lock,
    Unlock,
    Upload,
    CreditCard,
    ShieldCheck,
    ArrowRight,
    Search,
    Paperclip
} from 'lucide-react';
import { CircularProgress } from '@/components/ui/circular-progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface Milestone {
    id: string;
    title: string;
    status: 'pending' | 'submitted' | 'approved';
    deliverable?: string;
    locked: boolean;
    value: string;
}

interface ProjectInspectorProps {
    isOpen: boolean;
    onClose: () => void;
    project: {
        id: string;
        title: string;
        client: string;
        dev: string;
        value: string;
        progress: number;
        status: string;
    } | null;
}

export const ProjectInspector = ({ isOpen, onClose, project }: ProjectInspectorProps) => {
    if (!project) return null;

    const milestones: Milestone[] = [
        { id: 'M1', title: 'UI/UX Design Phase', status: 'approved', deliverable: 'https://figma.com/design/1', locked: true, value: 'Ksh 100k' },
        { id: 'M2', title: 'Frontend Core Setup', status: 'submitted', deliverable: 'https://github.com/repo/pr/1', locked: false, value: 'Ksh 150k' },
        { id: 'M3', title: 'API Integration', status: 'pending', locked: false, value: 'Ksh 100k' },
        { id: 'M4', title: 'QA & Final Polish', status: 'pending', locked: false, value: 'Ksh 100k' },
    ];

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl p-0 overflow-hidden bg-white rounded-[2rem] border-none shadow-2xl">
                <div className="bg-gray-900 p-8 text-white relative">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <CircularProgress progress={project.progress} size={120} strokeWidth={8} showText={false} />
                    </div>

                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                        <div className="space-y-2">
                            <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 font-black uppercase tracking-widest text-[10px]">Project Inspector</Badge>
                            <DialogTitle className="text-3xl font-black tracking-tight">{project.title}</DialogTitle>
                            <DialogDescription className="text-gray-400 font-medium">
                                {project.client} • {project.id}
                            </DialogDescription>
                        </div>
                        <div className="flex gap-3">
                            <Button variant="outline" className="bg-white/5 border-white/10 hover:bg-white/10 text-white rounded-xl">
                                <LinkIcon className="h-4 w-4 mr-2" /> Project CRM
                            </Button>
                            <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold">
                                Contact Dev/Client
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="p-8">
                    <Tabs defaultValue="milestones" className="w-full">
                        <TabsList className="bg-gray-100 p-1 rounded-xl mb-8">
                            <TabsTrigger value="milestones" className="rounded-lg font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">Milestones & Deliverables</TabsTrigger>
                            <TabsTrigger value="escrow" className="rounded-lg font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">Escrow & Payments</TabsTrigger>
                            <TabsTrigger value="activity" className="rounded-lg font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">Audit Log</TabsTrigger>
                        </TabsList>

                        <TabsContent value="milestones" className="space-y-6">
                            <div className="grid gap-4">
                                {milestones.map((m) => (
                                    <div key={m.id} className="flex items-center justify-between p-5 bg-gray-50 rounded-2xl border border-gray-100 hover:border-blue-200 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className={`h-10 w-10 rounded-full flex items-center justify-center font-black ${m.status === 'approved' ? 'bg-emerald-100 text-emerald-600' :
                                                    m.status === 'submitted' ? 'bg-blue-100 text-blue-600' :
                                                        'bg-gray-200 text-gray-500'
                                                }`}>
                                                {m.status === 'approved' ? <CheckCircle2 className="h-5 w-5" /> : m.id}
                                            </div>
                                            <div>
                                                <h5 className="font-bold text-gray-900">{m.title}</h5>
                                                <div className="flex items-center gap-3">
                                                    <span className="text-[10px] font-black uppercase text-gray-400">Value: {m.value}</span>
                                                    {m.deliverable && (
                                                        <a href={m.deliverable} target="_blank" className="flex items-center text-[10px] font-black uppercase text-blue-600 hover:underline">
                                                            <Paperclip className="h-3 w-3 mr-1" /> View Deliverable
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <Badge variant="outline" className={`rounded-full px-3 ${m.status === 'approved' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                                    m.status === 'submitted' ? 'bg-blue-50 text-blue-600 border-blue-100 shadow-[0_0_15px_rgba(59,130,246,0.15)] animate-pulse' :
                                                        'bg-gray-100 text-gray-400 border-gray-200'
                                                }`}>
                                                {m.status.charAt(0).toUpperCase() + m.status.slice(1)}
                                            </Badge>

                                            <Button variant="ghost" size="sm" className={`rounded-lg ${m.locked ? 'text-gray-400' : 'text-blue-600'}`}>
                                                {m.locked ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
                                            </Button>

                                            {m.status === 'submitted' && (
                                                <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold">Approve</Button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <Button variant="outline" className="w-full border-dashed border-2 py-8 rounded-2xl font-black uppercase tracking-widest text-gray-400 hover:text-blue-600 hover:border-blue-500 transition-all">
                                <Upload className="h-5 w-5 mr-2" /> Add Global Deliverable Link
                            </Button>
                        </TabsContent>

                        <TabsContent value="escrow" className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600 mb-2">Released to Dev</p>
                                    <h4 className="text-2xl font-black text-emerald-700">Ksh 100,000</h4>
                                </div>
                                <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-blue-600 mb-2">Held in Escrow</p>
                                    <h4 className="text-2xl font-black text-blue-700">Ksh 350,000</h4>
                                </div>
                                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Admin Fee (5%)</p>
                                    <h4 className="text-2xl font-black text-gray-700">Ksh 22,500</h4>
                                </div>
                            </div>
                            <div className="p-6 bg-gray-900 rounded-3xl text-white flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 bg-blue-600 rounded-2xl flex items-center justify-center">
                                        <ShieldCheck className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <p className="font-bold">Creative Escrow Insurance</p>
                                        <p className="text-xs text-gray-400">110% Money Back Security Active</p>
                                    </div>
                                </div>
                                <Button className="bg-white text-black hover:bg-gray-100 font-bold rounded-xl">Override Balance</Button>
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>
            </DialogContent>
        </Dialog>
    );
};
