'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, FileText, Download, Filter, MoreVertical, Image as ImageIcon, Code } from 'lucide-react';

export default function ClientFiles() {
    const files = [
        { name: 'Project_Contract_Signed.pdf', type: 'doc', size: '2.4 MB', date: 'Oct 24, 2026', category: 'Legal' },
        { name: 'App_UI_Kit_v2.fig', type: 'design', size: '145 MB', date: 'Oct 20, 2026', category: 'Design' },
        { name: 'Backend_API_Spec.json', type: 'code', size: '45 KB', date: 'Oct 15, 2026', category: 'Development' },
        { name: 'Logo_Assets.zip', type: 'image', size: '12 MB', date: 'Oct 15, 2026', category: 'Brand' },
    ];

    const getIcon = (type: string) => {
        switch (type) {
            case 'code': return <Code className="h-8 w-8 text-blue-500" />;
            case 'image': return <ImageIcon className="h-8 w-8 text-purple-500" />;
            case 'design': return <div className="h-8 w-8 bg-black rounded flex items-center justify-center text-white font-bold text-[10px]">Fg</div>;
            default: return <FileText className="h-8 w-8 text-red-500" />;
        }
    }

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Project Files</h1>
                    <p className="text-gray-500">Central repository for all your contracts, designs, and deliverables.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2">
                        <Download className="h-4 w-4" /> Download All
                    </Button>
                    <Button>
                        Upload File
                    </Button>
                </div>
            </div>

            <div className="flex items-center gap-2 mb-6">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
                    <Input placeholder="Search filenames..." className="pl-9" />
                </div>
                <Button variant="ghost" size="icon">
                    <Filter className="h-4 w-4" />
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {files.map((file, i) => (
                    <Card key={i} className="hover:shadow-md transition-shadow cursor-pointer group">
                        <CardContent className="p-4 flex items-start gap-4">
                            <div className="p-3 bg-gray-50 rounded-lg group-hover:bg-gray-100 transition-colors">
                                {getIcon(file.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start">
                                    <h4 className="font-medium text-sm text-gray-900 truncate pr-2" title={file.name}>{file.name}</h4>
                                    <MoreVertical className="h-4 w-4 text-gray-400 shrink-0" />
                                </div>
                                <p className="text-xs text-gray-500 mt-1">{file.size} • {file.date}</p>
                                <Badge variant="secondary" className="mt-2 text-[10px] bg-gray-100 text-gray-500 border-0">
                                    {file.category}
                                </Badge>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
