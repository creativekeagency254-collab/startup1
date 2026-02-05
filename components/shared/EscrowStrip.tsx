import Link from 'next/link';
import { ArrowRight, Lock, ShieldCheck } from 'lucide-react';
import { cn } from "@/lib/utils";

export function EscrowStrip({ className }: { className?: string }) {
    return (
        <div className={cn("bg-escrow-bg border-b border-green-100 w-full z-30 relative", className)}>
            <div className="max-w-[1600px] mx-auto px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-emerald-900">
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 font-semibold bg-white/50 px-2 py-1 rounded text-emerald-800 border border-emerald-100 shadow-sm">
                        <ShieldCheck className="h-4 w-4" />
                        <span>Escrow Protection Active</span>
                    </div>
                </div>

                <div className="flex-1 flex items-center justify-center text-center px-4">
                    <p className="text-emerald-800 leading-relaxed font-medium">
                        43% deposit held until milestone approval. <span className="opacity-40 mx-2">|</span> 110% refund guarantee on validated disputes.
                    </p>
                </div>

                <Link href="/how-escrow-works" className="flex items-center gap-1 font-semibold hover:text-emerald-700 hover:underline decoration-emerald-500 underline-offset-4 whitespace-nowrap">
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                </Link>
            </div>
        </div>
    );
}
