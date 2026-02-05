'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, Send, MoreVertical, Phone, Video } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const conversations = [
    {
        id: 1,
        name: 'DevTeam One',
        role: 'Developer',
        lastMessage: 'I have uploaded the latest build for review.',
        time: '2m ago',
        unread: 2,
        online: true,
    },
    {
        id: 2,
        name: 'Amos Helper',
        role: 'Commissioner',
        lastMessage: 'Great, let me know if you need anything else.',
        time: '1h ago',
        unread: 0,
        online: false,
    },
    {
        id: 3,
        name: 'Support Agent',
        role: 'Support',
        lastMessage: 'Your ticket #1234 has been resolved.',
        time: '1d ago',
        unread: 0,
        online: true,
    },
];

const messages = [
    {
        id: 1,
        sender: 'DevTeam One',
        content: 'Hi there! Just checking in on the milestone approval.',
        time: '10:30 AM',
        isMe: false,
    },
    {
        id: 2,
        sender: 'Me',
        content: 'Hey! Yes, I saw the notification. I am reviewing the APK now.',
        time: '10:32 AM',
        isMe: true,
    },
    {
        id: 3,
        sender: 'DevTeam One',
        content: 'Perfect. Let us know if you find any issues with the login flow.',
        time: '10:33 AM',
        isMe: false,
    },
    {
        id: 4,
        sender: 'DevTeam One',
        content: 'I have uploaded the latest build for review.',
        time: '10:35 AM',
        isMe: false,
    },
];

export default function MessagesPage() {
    const [selectedChat, setSelectedChat] = useState(conversations[0]);

    return (
        <div className="h-[calc(100vh-8rem)] flex rounded-card border border-gray-200 bg-white overflow-hidden shadow-sm">
            {/* Sidebar List */}
            <div className="w-full md:w-80 border-r border-gray-200 flex flex-col">
                <div className="p-4 border-b border-gray-200">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
                        <Input placeholder="Search messages..." className="pl-9 bg-gray-50" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {conversations.map((chat) => (
                        <button
                            key={chat.id}
                            onClick={() => setSelectedChat(chat)}
                            className={cn(
                                "w-full p-4 flex gap-3 hover:bg-gray-50 transition-colors text-left border-b border-gray-50",
                                selectedChat.id === chat.id ? "bg-blue-50/50" : ""
                            )}
                        >
                            <div className="relative">
                                <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center font-semibold text-gray-600">
                                    {chat.name.substring(0, 2)}
                                </div>
                                {chat.online && (
                                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-white" />
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-baseline mb-0.5">
                                    <span className={cn("font-medium truncate", selectedChat.id === chat.id ? "text-blue-700" : "text-gray-900")}>
                                        {chat.name}
                                    </span>
                                    <span className="text-xs text-gray-400 shrink-0">{chat.time}</span>
                                </div>
                                <p className="text-sm text-gray-500 truncate">{chat.lastMessage}</p>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col hidden md:flex">
                {/* Chat Header */}
                <div className="h-16 border-b border-gray-200 flex items-center justify-between px-6">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold">
                            {selectedChat.name.substring(0, 2)}
                        </div>
                        <div>
                            <h3 className="font-semibold text-gray-900 leading-none">{selectedChat.name}</h3>
                            <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                                <span className="block h-1.5 w-1.5 rounded-full bg-green-500" />
                                Online
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                        <Button variant="ghost" size="icon"><Phone className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon"><Video className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                    </div>
                </div>

                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/50">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={cn(
                                "flex w-full",
                                msg.isMe ? "justify-end" : "justify-start"
                            )}
                        >
                            <div className={cn(
                                "max-w-[70%] rounded-2xl px-4 py-3 text-sm shadow-sm",
                                msg.isMe
                                    ? "bg-primary text-white rounded-tr-none"
                                    : "bg-white text-gray-900 border border-gray-100 rounded-tl-none"
                            )}>
                                <p>{msg.content}</p>
                                <p className={cn(
                                    "text-[10px] mt-1 text-right",
                                    msg.isMe ? "text-blue-100" : "text-gray-400"
                                )}>
                                    {msg.time}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white border-t border-gray-200">
                    <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                        <Input placeholder="Type your message..." className="bg-gray-50 border-gray-200" />
                        <Button type="submit" size="icon" className="shrink-0">
                            <Send className="h-4 w-4" />
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
