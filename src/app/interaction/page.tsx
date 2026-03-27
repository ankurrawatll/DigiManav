"use client";

import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { VideoPanel } from "@/components/VideoPanel";
import { ChatBox } from "@/components/ChatBox";
import { MicButton } from "@/components/MicButton";
import { LanguageSelector } from "@/components/LanguageSelector";
import { Sparkles, BookOpen, Activity, HeartPulse, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function InteractionModule() {
    const [domain, setDomain] = useState("education");

    const avatarMaps: Record<string, { src: string, name: string, title: string, icon: any, color: string }> = {
        education: { 
            src: "https://embed.liveavatar.com/v1/4b61c77a-81e9-4fd3-9abc-23460f356fb3", 
            name: "Professor Aditi", 
            title: "Global Education Node",
            icon: BookOpen,
            color: "text-brand-blue"
        },
        healthcare: { 
            src: "https://embed.liveavatar.com/v1/d6071c32-7ad1-4acf-bf4c-4dffbd61d122", 
            name: "Medical Engine Alpha", 
            title: "Health Diagnostic Proxy",
            icon: Activity,
            color: "text-brand-cyan"
        },
        fitness: { 
            src: "https://embed.liveavatar.com/v1/dba3958c-ddc9-4747-9738-5c47ee426cc7", 
            name: "Coach Pulse", 
            title: "Biometric Performance Lead",
            icon: HeartPulse,
            color: "text-brand-purple"
        }
    };

    const currentAvatar = avatarMaps[domain];

    const handleVoiceInput = (isRecording: boolean) => {
        console.log("Mic recording:", isRecording);
    };

    return (
        <PageLayout>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
                <div>
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 mb-2"
                    >
                        <Sparkles className="w-3.5 h-3.5 text-brand-cyan" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Neural Intervene Console</span>
                    </motion.div>
                    <h1 className="text-4xl md:text-5xl font-heading font-black text-gradient from-white to-white/60">
                        Global Interaction
                    </h1>
                </div>

                {/* Domain Switcher */}
                <div className="flex p-1.5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-xl">
                    {Object.entries(avatarMaps).map(([key, value]) => (
                        <button
                            key={key}
                            onClick={() => setDomain(key)}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                                domain === key 
                                ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.2)]" 
                                : "text-white/40 hover:text-white"
                            }`}
                        >
                            <value.icon className={`w-3.5 h-3.5 ${domain === key ? 'text-black' : value.color}`} />
                            <span className="hidden sm:inline">{key}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[750px] mb-12">
                {/* Left Side: Neural Processing & Chat */}
                <div className="lg:col-span-4 flex flex-col gap-6 h-full">
                    {/* Chat Hub */}
                    <div className="flex-1 min-h-0 relative group">
                        <div className="absolute -inset-1 bg-gradient-to-b from-brand-cyan/20 to-transparent rounded-[2rem] blur opacity-0 group-hover:opacity-100 transition duration-1000" />
                        <ChatBox />
                    </div>

                    {/* Input Processing Bar */}
                    <div className="p-4 rounded-2xl glass-panel border border-white/10 flex items-center justify-between gap-4 shadow-xl">
                        <LanguageSelector />
                        <div className="flex flex-col items-center flex-1">
                            <span className="text-[9px] font-black text-white/20 uppercase tracking-[0.3em] mb-1">Neural Relay</span>
                            <div className="flex gap-1">
                                {[1,2,3].map(i => (
                                    <div key={i} className="w-1 h-3 rounded-full bg-brand-cyan/20 animate-pulse" style={{ animationDelay: `${i * 200}ms` }} />
                                ))}
                            </div>
                        </div>
                        <MicButton onToggle={handleVoiceInput} className="scale-90 hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-shadow" />
                    </div>
                    
                    {/* System Summary Widget */}
                    <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-emerald-400/10 rounded-lg">
                                <Cpu className="w-4 h-4 text-emerald-400" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Orchestrator</p>
                                <p className="text-xs font-bold">DIGIMANAV-CORE-1</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Latency</p>
                            <p className="text-xs font-bold text-brand-cyan">24.2ms</p>
                        </div>
                    </div>
                </div>

                {/* Right Side: Virtual Entity Display */}
                <div className="lg:col-span-8 h-full relative group">
                    <div className="absolute -inset-2 bg-gradient-to-r from-brand-cyan/10 via-brand-blue/10 to-brand-purple/10 rounded-[2.5rem] blur-[40px] opacity-20 group-hover:opacity-40 transition-opacity duration-1000" />
                    <div className="h-full rounded-3xl glass-panel border border-white/10 overflow-hidden relative shadow-2xl">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-cyan/50 to-transparent" />
                        
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={domain}
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.02 }}
                                transition={{ duration: 0.5, ease: "circOut" }}
                                className="h-full w-full"
                            >
                                <VideoPanel
                                    iframeSrc={currentAvatar.src}
                                    domainName={currentAvatar.title}
                                    avatarName={currentAvatar.name}
                                    className="h-full w-full rounded-none border-none shadow-none"
                                />
                            </motion.div>
                        </AnimatePresence>

                        {/* Top Overlay Indicator */}
                        <div className="absolute top-6 right-6 flex items-center gap-3">
                            <div className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
                                <span className="text-[9px] font-black uppercase tracking-widest text-white/80">Stream Integrity: 99.8%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PageLayout>
    );
}
