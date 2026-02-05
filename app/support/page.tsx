'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { MessageSquare, Mail, Phone, LifeBuoy, FileText } from 'lucide-react';

export default function SupportPage() {
    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <div className="text-center space-y-4 py-8">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900">How can we help?</h1>
                <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                    Search our knowledge base or get in touch with our expert support team.
                </p>
                <div className="max-w-xl mx-auto relative pt-4">
                    <div className="relative">
                        <Input
                            placeholder="Search for answers..."
                            className="h-12 pl-10 bg-white shadow-sm border-gray-200"
                        />
                        <LifeBuoy className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="hover:shadow-md transition-shadow cursor-pointer border-gray-100">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5 text-blue-600" />
                            Documentation
                        </CardTitle>
                        <CardDescription>Browse tutorials and guides.</CardDescription>
                    </CardHeader>
                </Card>
                <Card className="hover:shadow-md transition-shadow cursor-pointer border-gray-100">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <MessageSquare className="h-5 w-5 text-emerald-600" />
                            Live Chat
                        </CardTitle>
                        <CardDescription>Talk to us in real-time.</CardDescription>
                    </CardHeader>
                </Card>
                <Card className="hover:shadow-md transition-shadow cursor-pointer border-gray-100">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Mail className="h-5 w-5 text-purple-600" />
                            Email Support
                        </CardTitle>
                        <CardDescription>Get a response within 24h.</CardDescription>
                    </CardHeader>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 pt-8">
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="item-1">
                            <AccordionTrigger>How does the 110% refund guarantee work?</AccordionTrigger>
                            <AccordionContent>
                                If a dispute is validated and found in your favor, we refund your original deposit plus an additional 10% as a courtesy for the inconvenience.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                            <AccordionTrigger>When are funds released from Escrow?</AccordionTrigger>
                            <AccordionContent>
                                Funds are released only when you explicitly approve a project milestone. You have full control over the release process.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-3">
                            <AccordionTrigger>Can I change my developer mid-project?</AccordionTrigger>
                            <AccordionContent>
                                Yes, you can request a team change. We will facilitate the handover of assets and ensure the new team is up to speed.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>

                <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900">Contact Us</h2>
                    <Card>
                        <CardContent className="space-y-4 pt-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label className="text-gray-500">First Name</Label>
                                    <Input placeholder="Jane" />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-gray-500">Last Name</Label>
                                    <Input placeholder="Doe" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-gray-500">Email</Label>
                                <Input placeholder="jane@example.com" />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-gray-500">Message</Label>
                                <textarea
                                    className="min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    placeholder="Tell us more about your issue..."
                                />
                            </div>
                            <Button className="w-full bg-gray-900 hover:bg-gray-800">Send Message</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

function Label({ children, className }: { children: React.ReactNode, className?: string }) {
    return <label className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className}`}>{children}</label>
}
