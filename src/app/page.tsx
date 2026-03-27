"use client";

import { PageLayout } from "@/components/PageLayout";
import { VideoPanel } from "@/components/VideoPanel";
import { DomainCard } from "@/components/DomainCard";
import { BookOpen, Activity, HeartPulse, ArrowRight, Sparkles, ShieldCheck, Globe, Zap } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <PageLayout>
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center mt-8 mb-32 relative">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-white/10 mb-10 text-[10px] font-black uppercase tracking-[0.3em] text-brand-cyan"
        >
          <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse shadow-[0_0_10px_rgba(0,229,255,1)]" />
          Neural Engine Status: Online
        </motion.div>

        <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-7xl md:text-9xl font-heading font-black tracking-tighter mb-8 leading-tight"
        >
          <span className="text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">DIGI</span>
          <span className="text-gradient from-brand-cyan via-brand-blue to-brand-purple italic">MANAV</span>
        </motion.h1>

        <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-xl md:text-3xl text-white/40 max-w-3xl mb-16 font-medium leading-relaxed tracking-tight"
        >
            The world's most advanced <span className="text-white font-bold underline decoration-brand-cyan underline-offset-8 decoration-2">Real-Time</span> 
            <br />Digital Human orchestration platform.
        </motion.p>

        <div className="flex flex-wrap items-center justify-center gap-6 mb-24">
            <Link
                href="/interaction"
                className="group relative inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-brand-blue text-white font-black text-sm uppercase tracking-widest transition-all duration-300 shadow-[0_0_40px_rgba(0,119,255,0.4)] hover:shadow-[0_0_60px_rgba(0,119,255,0.6)] transform hover:-translate-y-1 active:scale-95 overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                Initiate Interaction <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link
                href="/dashboard"
                className="px-10 py-5 rounded-2xl bg-white/5 border border-white/10 text-white/70 font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-all duration-300"
            >
                Enterprise Portal
            </Link>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 w-full max-w-5xl mx-auto px-4 opacity-30 hover:opacity-100 transition-opacity duration-700">
            {[
                { icon: Zap, label: "24ms Latency" },
                { icon: Globe, label: "Multilingual" },
                { icon: ShieldCheck, label: "Secure Vault" },
                { icon: Sparkles, label: "Neural TTS" }
            ].map((item, i) => (
                <div key={i} className="flex items-center justify-center gap-2 font-black text-[10px] uppercase tracking-widest py-4 border border-white/5 rounded-2xl bg-white/[0.02]">
                    <item.icon className="w-4 h-4 text-brand-cyan" />
                    {item.label}
                </div>
            ))}
        </div>
      </div>

      {/* Main Experience Panel */}
      <div className="w-full max-w-6xl mx-auto mb-40 relative group px-4">
        <div className="absolute -inset-4 bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple rounded-[3rem] blur-[50px] opacity-10 group-hover:opacity-20 transition duration-1000" />
        <div className="glass-panel p-2 rounded-[2.5rem] border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-brand-cyan to-transparent rounded-full shadow-[0_0_20px_rgba(0,229,255,1)]" />
            <VideoPanel
                iframeSrc="https://embed.liveavatar.com/v1/4b61c77a-81e9-4fd3-9abc-23460f356fb3"
                domainName="Live Global Ambassador"
                avatarName="Aditi"
            />
        </div>
      </div>

      {/* Domain Grid */}
      <div className="space-y-12 mb-40">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-cyan mb-4">Core Modalities</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-black mb-6">Designed for Every Industry</h3>
            <p className="text-white/40 font-medium italic underline decoration-white/10 underline-offset-8">Switch between specialized neural engines with a single synapse.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-7xl mx-auto relative px-4">
            <div className="absolute -inset-20 bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="animate-floating [animation-delay:-1s]">
                <DomainCard
                title="Education"
                description="Synthesize lectures, translate knowledge, and engage students with specialized AI teaching nodes."
                icon={BookOpen}
                href="/education"
                color="blue"
                />
            </div>
            <div className="animate-floating">
                <DomainCard
                title="Healthcare"
                description="Secure, HIPAA-compliant diagnostic assistance and multilingual patient outreach engines."
                icon={Activity}
                href="/healthcare"
                color="cyan"
                />
            </div>
            <div className="animate-floating [animation-delay:-2s]">
                <DomainCard
                title="Fitness"
                description="High-intensity athletic coaching and real-time biometric analysis for personalized peak performance."
                icon={HeartPulse}
                href="/fitness"
                color="accent"
                />
            </div>
        </div>
      </div>

      {/* Social Proof / Partners */}
      <div className="border-t border-white/5 pt-20 pb-10 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 mb-10">Trusted for the Next Generation of Interaction</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 grayscale opacity-30 hover:grayscale-0 hover:opacity-60 transition-all duration-700">
                <span className="text-2xl font-black tracking-tighter">APOLLO <span className="text-xs">HEALTH</span></span>
                <span className="text-2xl font-black tracking-tighter italic text-brand-blue">IIT <span className="not-italic">DELHI</span></span>
                <span className="text-2xl font-black tracking-tighter">GOLD'S <span className="text-xs">GYM</span></span>
                <span className="text-2xl font-black tracking-tighter">FORTIS <span className="text-xs">CARE</span></span>
            </div>
      </div>
    </PageLayout>
  );
}
