"use client";

import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { VideoPanel } from "@/components/VideoPanel";
import { ChatBox } from "@/components/ChatBox";
import { MicButton } from "@/components/MicButton";
import { LanguageSelector } from "@/components/LanguageSelector";
import { MessageSquare, Settings2 } from "lucide-react";

export default function InteractionModule() {
    const [domain, setDomain] = useState("education");

    const avatarMaps: Record<string, { src: string, name: string, title: string }> = {
        education: { src: "https://embed.liveavatar.com/v1/4b61c77a-81e9-4fd3-9abc-23460f356fb3", name: "Professor Aditi", title: "Education Expert" },
        healthcare: { src: "https://embed.liveavatar.com/v1/d6071c32-7ad1-4acf-bf4c-4dffbd61d122", name: "Dr. AI", title: "Medical Advisor" },
        fitness: { src: "https://embed.liveavatar.com/v1/dba3958c-ddc9-4747-9738-5c47ee426cc7", name: "Coach AI", title: "Fitness Instructor" }
    };

    const currentAvatar = avatarMaps[domain];

    // Stub function
    const handleVoiceInput = (isRecording: boolean) => {
        console.log("Mic recording:", isRecording);
    };

    const handleLanguageChange = (lang: string) => {
        console.log("Language changed to:", lang);
    };

    return (
        <PageLayout>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-heading font-bold flex items-center gap-3">
                        <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
                            <MessageSquare className="w-6 h-6" />
                        </div>
                        Global Interaction
                    </h1>
                    <p className="text-white/60 mt-2">Real-time conversational interface across all domain avatars.</p>
                </div>

                <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/10">
                    <Settings2 className="w-5 h-5 text-white/50 ml-2" />
                    <select
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        className="bg-transparent text-sm font-medium focus:outline-none appearance-none pr-4 text-white"
                    >
                        <option value="education">Education Domain</option>
                        <option value="healthcare">Healthcare Domain</option>
                        <option value="fitness">Fitness Domain</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[700px]">
                {/* Left Side: Chat & Inputs */}
                <div className="lg:col-span-4 flex flex-col gap-4 h-full">
                    <div className="flex-1 min-h-0">
                        <ChatBox />
                    </div>

                    <div className="p-4 rounded-2xl glass-panel border border-white/10 flex items-center justify-between gap-4">
                        <LanguageSelector />
                        <div className="flex-1 text-center">
                            <span className="text-xs font-medium text-white/50 uppercase tracking-widest">Voice Control</span>
                        </div>
                        <MicButton onToggle={handleVoiceInput} className="scale-90" />
                    </div>
                </div>

                {/* Right Side: Video Panel */}
                <div className="lg:col-span-8 h-full">
                    <div className="h-full rounded-2xl glass-panel border border-white/10 overflow-hidden relative">
                        <VideoPanel
                            iframeSrc={currentAvatar.src}
                            domainName={currentAvatar.title}
                            avatarName={currentAvatar.name}
                            className="h-full w-full rounded-none border-none shadow-none"
                        />
                    </div>
                </div>
            </div>
        </PageLayout>
    );
}
