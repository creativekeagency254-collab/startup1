'use client';

import { useState } from 'react';
import ProfileView from '@/components/profile/ProfileView';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

// Mock data for initial build
const MOCK_PROFILE = {
    profileId: "prof_abc123",
    type: "commissioner" as const,
    name: "Aisha Mwangi",
    title: "Commissioner — Enterprise Sales (Kenya, EA)",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
    coverUrl: "https://images.unsplash.com/photo-1557683316-973673baf926?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    oneLiner: "I connect schools & SMEs with trusted dev teams across East Africa.",
    bio: "With over 8 years of experience in the East African tech ecosystem, I specialize in bridging the gap between non-technical stakeholders and high-performance development teams. My focus and expertise lie in School Management Systems and Enterprise ERP solutions.",
    roles: ["Commissioner"],
    services: ["Lead generation", "Sales meetings", "Client onboarding"],
    languages: ["English", "Swahili"],
    location: "Nairobi, Kenya",
    responseTimeHours: 6,
    rating: 4.8,
    projectsClosed: 42,
    avgDealSize: 4500,
    referralCode: "AISHAMW",
    referralTreeCount: 8,
    verification: {
        idVerified: true,
        phoneVerified: true,
        platformVetted: true
    },
    portfolio: [
        {
            id: "case_01",
            title: "School Portal - Kijiji Academy",
            outcome: "Enrolled 200 students in 3 months",
            value: 5500,
            img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        },
        {
            id: "case_02",
            title: "E-commerce Uplift - Zuri Styles",
            outcome: "Daily revenue increased by 35%",
            value: 3200,
            img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        }
    ],
    links: {
        whatsapp: "https://wa.me/2547xxxx",
        email: "aisha@creative.ke",
        linkedin: "https://linkedin.com/in/aisha"
    },
    availability: {
        calendarConnected: true,
        nextOpenSlots: ["2026-02-10T09:00:00+03:00", "2026-02-10T11:00:00+03:00"]
    },
    publicVisibility: "public" as const,
};

export default function ProfilePage() {
    const [isGlassTheme, setIsGlassTheme] = useState(false);

    return (
        <div className={`min-h-screen transition-colors duration-500 ${isGlassTheme ? 'bg-[#0a0a0c]' : 'bg-gray-50'}`}>
            {/* Theme Toggle (Utility for testing/viewing) */}
            <div className="fixed top-6 right-6 z-[100] flex gap-2">
                <Button
                    variant="premium-3d"
                    size="sm"
                    className={`h-12 px-6 rounded-full ${!isGlassTheme ? 'border-blue-500' : 'opacity-50'}`}
                    onClick={() => setIsGlassTheme(false)}
                >
                    White
                </Button>
                <Button
                    variant="premium-3d"
                    size="sm"
                    className={`h-12 px-6 rounded-full bg-blue-600 ${isGlassTheme ? 'border-white' : 'opacity-50'}`}
                    onClick={() => setIsGlassTheme(true)}
                >
                    Black
                </Button>
            </div>

            <div className="max-w-[1400px] mx-auto pt-12 pb-24 px-4 sm:px-6 lg:px-8">
                <ProfileView profile={MOCK_PROFILE} theme={isGlassTheme ? 'glass' : 'light'} />
            </div>
        </div>
    );
}
