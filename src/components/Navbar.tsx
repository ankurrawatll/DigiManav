"use client";

import Link from "next/link";
import { Activity, BookOpen, HeartPulse, LayoutDashboard, MessageSquare, ShieldCheck } from "lucide-react";

export function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 h-20 bg-[#020617]/40 backdrop-blur-3xl border-b border-white/5 flex items-center justify-between px-8 md:px-12 transition-all duration-500">
            <div className="flex items-center gap-4 group">
                <div className="relative">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-cyan to-brand-blue flex items-center justify-center shadow-[0_0_20px_rgba(0,229,255,0.3)] group-hover:shadow-[0_0_40px_rgba(0,229,255,0.5)] transition-all duration-500 transform group-hover:rotate-6">
                        <Activity className="text-white w-7 h-7" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[#020617] animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                </div>
                <Link href="/" className="text-2xl font-black tracking-tighter flex items-center gap-1">
                    DIGI<span className="text-gradient from-brand-cyan to-brand-blue">MANAV</span>
                    <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-1 ml-1 hidden sm:block">AI ENGINE</span>
                </Link>
            </div>

            <div className="hidden lg:flex items-center gap-10">
                <Link href="/education" className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 hover:text-brand-cyan transition-all duration-300">
                    Education
                </Link>
                <Link href="/healthcare" className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 hover:text-brand-cyan transition-all duration-300">
                    Healthcare
                </Link>
                <Link href="/fitness" className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 hover:text-brand-cyan transition-all duration-300">
                    Fitness
                </Link>
                <div className="w-[1px] h-4 bg-white/10" />
                <Link href="/interaction" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-brand-cyan hover:text-white transition-all duration-300">
                    <MessageSquare className="w-4 h-4" /> Live Intervene
                </Link>
            </div>

            <div className="flex items-center gap-4">
                <Link href="/dashboard" className="hidden md:flex items-center gap-2 px-5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300 font-black text-[10px] uppercase tracking-widest text-white/70">
                    <LayoutDashboard className="w-4 h-4 text-brand-blue" /> Command Center
                </Link>
                <button className="px-6 py-2.5 rounded-xl bg-brand-cyan text-black font-black text-[10px] uppercase tracking-widest hover:bg-white hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] transition-all duration-300 transform hover:-translate-y-1 active:scale-95">
                    Login Platform
                </button>
            </div>
        </nav>
    );
}

