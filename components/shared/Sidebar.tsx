'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
    LayoutDashboard,
    FolderOpen,
    CreditCard,
    MessageSquare,
    FileText,
    LifeBuoy,
    Settings,
    LogOut,
    Menu,
    Users,
    TrendingUp,
    Briefcase,
    Search,
    Shield,
    ShieldAlert,
    DollarSign,
    BarChart3,
    Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

// Define menu items for each role
const roleMenus = {
    client: [
        { title: 'Dashboard', href: '/client/dashboard', icon: LayoutDashboard },
        { title: 'Projects', href: '/client/projects', icon: FolderOpen },
        { title: 'Payments', href: '/client/payments', icon: CreditCard },
        { title: 'Messages', href: '/client/messages', icon: MessageSquare },
        { title: 'Showcase', href: '/client/showcase', icon: Star },
    ],
    commissioner: [
        { title: 'Overview', href: '/commissioner/dashboard', icon: LayoutDashboard },
        { title: 'My Team', href: '/commissioner/team', icon: Users },
        { title: 'Earnings', href: '/commissioner/earnings', icon: TrendingUp },
        { title: 'Leads', href: '/commissioner/leads', icon: Users },
        { title: 'Resources', href: '/commissioner/resources', icon: FileText },
    ],
    developer: [
        { title: 'Workspace', href: '/developer/dashboard', icon: LayoutDashboard },
        { title: 'Find Work', href: '/developer/jobs', icon: Search },
        { title: 'My Projects', href: '/developer/projects', icon: Briefcase },
        { title: 'Payments', href: '/developer/payments', icon: CreditCard },
    ],
    admin: [
        { title: 'Overview', href: '/admin/dashboard', icon: LayoutDashboard },
        { title: 'User Management', href: '/admin/users', icon: Users },
        { title: 'All Projects', href: '/admin/projects', icon: FolderOpen },
        { title: 'Escrow Ledger', href: '/admin/escrow', icon: DollarSign },
        { title: 'Disputes', href: '/admin/disputes', icon: ShieldAlert },
    ]
};

const bottomItems = [
    { title: 'Support', href: '/support', icon: LifeBuoy },
    { title: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    // Determine current role based on URL path
    const currentRole = pathname.startsWith('/commissioner') ? 'commissioner'
        : pathname.startsWith('/developer') ? 'developer'
            : pathname.startsWith('/admin') ? 'admin'
                : 'client';

    const menuItems = roleMenus[currentRole];

    // Dynamic settings path based on role
    const settingsPath = `/${currentRole}/settings`;

    const roleLabel = pathname.startsWith('/commissioner') ? 'Partner'
        : pathname.startsWith('/developer') ? 'Dev'
            : pathname.startsWith('/admin') ? 'God Mode'
                : 'Client';

    const roleColor = pathname.startsWith('/commissioner') ? 'text-purple-600 bg-purple-50'
        : pathname.startsWith('/developer') ? 'text-green-600 bg-green-50'
            : pathname.startsWith('/admin') ? 'text-gray-900 bg-gray-200 border-gray-900'
                : 'text-blue-600 bg-blue-50';

    return (
        <>
            <button
                className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-md shadow-sm border"
                onClick={() => setIsMobileOpen(!isMobileOpen)}
            >
                <Menu className="h-5 w-5" />
            </button>

            <aside className={cn(
                "fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out md:translate-x-0",
                isMobileOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="flex flex-col h-full">
                    {/* Logo */}
                    <div className="h-20 flex items-center px-6 border-b border-gray-100">
                        <Link href="/" className="flex items-center gap-2">
                            <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
                                Ultra
                            </span>
                        </Link>
                        <span className={cn("ml-2 text-xs font-medium px-2 py-0.5 rounded-full", roleColor)}>{roleLabel}</span>
                    </div>

                    {/* Main Nav */}
                    <div className="flex-1 py-6 px-4 space-y-1">
                        <p className="px-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Menu</p>
                        {menuItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-button transition-colors",
                                    pathname.startsWith(item.href)
                                        ? "bg-gray-100 text-gray-900"
                                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                )}
                            >
                                <item.icon className={cn("h-4 w-4", pathname.startsWith(item.href) ? "text-gray-900" : "text-gray-400")} />
                                {item.title}
                            </Link>
                        ))}
                    </div>

                    {/* Bottom Nav */}
                    <div className="p-4 border-t border-gray-100 space-y-1">
                        {bottomItems.map((item) => {
                            const href = item.title === 'Settings' ? settingsPath : item.href;
                            const isActive = pathname.startsWith(href);
                            return (
                                <Link
                                    key={item.title}
                                    href={href}
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-button transition-colors",
                                        isActive
                                            ? "bg-gray-100 text-gray-900"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                    )}
                                >
                                    <item.icon className={cn("h-4 w-4", isActive ? "text-gray-900" : "text-gray-400")} />
                                    {item.title}
                                </Link>
                            );
                        })}
                        <button className="flex w-full items-center gap-3 px-3 py-2 text-sm font-medium text-red-600 rounded-button hover:bg-red-50 transition-colors mt-2">
                            <LogOut className="h-4 w-4" />
                            Sign out
                        </button>
                    </div>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {isMobileOpen && (
                <div
                    className="fixed inset-0 z-30 bg-black/50 md:hidden"
                    onClick={() => setIsMobileOpen(false)}
                />
            )}
        </>
    );
}
