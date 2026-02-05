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
    MessageSquare,
    ShieldAlert,
    FileText,
    Paperclip,
    Send,
    User,
    Scale,
    AlertCircle,
    XCircle,
    CheckCircle2
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

interface DisputeWorkspaceProps {
    isOpen: boolean;
    onClose: () => void;
    dispute: {
        id: string;
        project: string;
        amount: string;
        reason: string;
        status: string;
        priority: string;
    } | null;
}

export const DisputeWorkspace = ({ isOpen, onClose, dispute }: DisputeWorkspaceProps) => {
    if (!dispute) return null;

    const messages = [
        { id: 1, sender: 'System', content: 'Dispute initiated by Client.', time: '2 days ago', role: 'system' },
        { id: 2, sender: 'Client', content: 'The developer stopped responding to my change requests for the last 5 days.', time: '1 day ago', role: 'user' },
        { id: 3, sender: 'Developer', content: 'I finished the agreed scope. The client is asking for additional features not in the contract.', time: '12h ago', role: 'dev' },
        { id: 4, sender: 'Admin', content: 'Reviewing scope document and git history now.', time: '2h ago', role: 'admin' },
    ];

    const evidence = [
        { id: 1, title: 'Original Contract.pdf', size: '1.2 MB', uploader: 'System' },
        { id: 2, title: 'Chat Logs - Milestone 2.csv', size: '245 KB', uploader: 'Client' },
        { id: 3, title: 'Final Preview Screenshot.png', size: '3.4 MB', uploader: 'Developer' },
    ];

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-5xl p-0 overflow-hidden bg-white rounded-[2rem] border-none shadow-2xl flex h-[80vh]">
                {/* Left Sidebar: Dispute Info & Evidence */}
                <div className="w-1/3 bg-gray-50 border-r border-gray-100 flex flex-col">
                    <div className="p-8 space-y-6">
                        <div className="space-y-2">
                            <Badge className="bg-red-500/10 text-red-600 border-red-200 font-black uppercase tracking-widest text-[8px]">Arbitration Chamber</Badge>
                            <DialogTitle className="text-2xl font-black tracking-tight">{dispute.id}</DialogTitle>
                            <p className="text-sm font-bold text-gray-900 leading-tight">{dispute.project}</p>
                        </div>

                        <div className="space-y-4">
                            <div className="p-4 bg-white rounded-2xl border border-gray-200 shadow-sm">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Locked Funds</p>
                                <p className="text-xl font-black text-gray-900">{dispute.amount}</p>
                            </div>
                            <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100 italic text-xs text-orange-800">
                                <span className="font-bold not-italic">Reason:</span> "{dispute.reason}"
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h5 className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                                <Paperclip className="h-3 w-3" /> Evidence Vault
                            </h5>
                            <div className="space-y-2">
                                {evidence.map((item) => (
                                    <div key={item.id} className="p-3 bg-white rounded-xl border border-gray-100 flex items-center justify-between group cursor-pointer hover:border-blue-400 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="h-8 w-8 bg-blue-50 rounded-lg flex items-center justify-center">
                                                <FileText className="h-4 w-4 text-blue-600" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold text-gray-900 truncate w-32">{item.title}</p>
                                                <p className="text-[8px] text-gray-400 font-medium">{item.size} • {item.uploader}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <Button variant="outline" className="w-full border-dashed border-2 py-6 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-400">
                                    Upload Evidence
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="mt-auto p-8 border-t border-gray-100 bg-white/50 space-y-3">
                        <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold">
                            <CheckCircle2 className="h-4 w-4 mr-2" /> Release to Dev
                        </Button>
                        <Button className="w-full bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold">
                            <XCircle className="h-4 w-4 mr-2" /> Full Client Refund
                        </Button>
                    </div>
                </div>

                {/* Right Area: Messaging */}
                <div className="flex-1 flex flex-col bg-white">
                    <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 bg-gray-900 rounded-full flex items-center justify-center">
                                <Scale className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-black text-gray-900">Arbiter Chat</h3>
                                <p className="text-[10px] text-emerald-500 font-black uppercase">Live Investigation</p>
                            </div>
                        </div>
                        <Badge variant="outline" className="text-gray-400 italic">Admin Monitoring Active</Badge>
                    </div>

                    <ScrollArea className="flex-1 p-8">
                        <div className="space-y-8">
                            {messages.map((msg) => (
                                <div key={msg.id} className={`flex gap-4 ${msg.role === 'admin' ? 'flex-row-reverse' : ''}`}>
                                    <div className={`h-10 w-10 rounded-2xl flex items-center justify-center shrink-0 ${msg.role === 'admin' ? 'bg-blue-600' :
                                            msg.role === 'system' ? 'bg-gray-100' :
                                                msg.role === 'dev' ? 'bg-emerald-100' :
                                                    'bg-purple-100'
                                        }`}>
                                        {msg.role === 'system' ? <AlertCircle className="h-5 w-5 text-gray-400" /> : <User className={`h-5 w-5 ${msg.role === 'admin' ? 'text-white' : 'text-gray-600'}`} />}
                                    </div>
                                    <div className={`space-y-1 ${msg.role === 'admin' ? 'items-end' : ''}`}>
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{msg.sender}</span>
                                            <span className="text-[8px] text-gray-300 font-medium">{msg.time}</span>
                                        </div>
                                        <div className={`p-4 rounded-2xl text-sm font-medium leading-relaxed max-w-sm ${msg.role === 'admin' ? 'bg-blue-600 text-white rounded-tr-none' :
                                                msg.role === 'system' ? 'bg-gray-50 text-gray-500 italic border border-gray-100' :
                                                    'bg-gray-100 text-gray-900 rounded-tl-none'
                                            }`}>
                                            {msg.content}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>

                    <div className="p-8 border-t border-gray-50">
                        <div className="relative">
                            <Input
                                placeholder="Write official arbiter message..."
                                className="h-16 pr-32 bg-gray-50 border-gray-100 rounded-2xl focus-visible:ring-blue-500/30 font-medium px-6"
                            />
                            <Button className="absolute right-2 top-2 h-12 px-6 bg-gray-900 hover:bg-black text-white rounded-xl font-bold">
                                <Send className="h-4 w-4 mr-2" /> Send
                            </Button>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};
