import Link from "next/link";
import { Activity, BookOpen, HeartPulse, LayoutDashboard, MessageSquare } from "lucide-react";

export function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 h-20 glass-panel border-b border-white/10 flex items-center justify-between px-8">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-cyan to-brand-blue flex items-center justify-center shadow-[0_0_15px_rgba(0,229,255,0.4)]">
                    <HeartPulse className="text-white w-6 h-6" />
                </div>
                <Link href="/" className="text-2xl font-heading font-bold tracking-tight">
                    Digi<span className="text-gradient">Manav</span>
                </Link>
            </div>

            <div className="hidden md:flex items-center gap-8">
                <Link href="/education" className="flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition-colors">
                    <BookOpen className="w-4 h-4" /> Education
                </Link>
                <Link href="/healthcare" className="flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition-colors">
                    <Activity className="w-4 h-4" /> Healthcare
                </Link>
                <Link href="/fitness" className="flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition-colors">
                    <HeartPulse className="w-4 h-4" /> Fitness
                </Link>
                <Link href="/interaction" className="flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition-colors">
                    <MessageSquare className="w-4 h-4" /> Live Chat
                </Link>
                <Link href="/dashboard" className="flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition-colors">
                    <LayoutDashboard className="w-4 h-4" /> Dashboard
                </Link>
            </div>

            <button className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-300 font-medium text-sm neon-border">
                Connect System
            </button>
        </nav>
    );
}
