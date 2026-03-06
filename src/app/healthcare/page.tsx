"use client";

import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { VideoPanel } from "@/components/VideoPanel";
import { InputCard } from "@/components/InputCard";
import { LanguageSelector } from "@/components/LanguageSelector";
import { Activity, Apple, Baby, Heart, ShieldAlert, Zap } from "lucide-react";

export default function HealthcareModule() {
    const [query, setQuery] = useState("");
    const [outputHtml, setOutputHtml] = useState("");

    // Stub function
    const handleHealthQuery = () => {
        setOutputHtml("<p>Analyzing your symptoms... <br/><br/>Based on your input, you should ensure you remain hydrated. However, remember this is an AI tool and not a substitute for professional medical advice.</p>");
    };

    const categories = [
        { title: "Nutrition", icon: Apple, color: "text-emerald-400" },
        { title: "Child Care", icon: Baby, color: "text-blue-400" },
        { title: "Wellness", icon: Heart, color: "text-rose-400" },
        { title: "First Aid", icon: ShieldAlert, color: "text-orange-400" }
    ];

    return (
        <PageLayout>
            <div className="mb-8">
                <h1 className="text-3xl font-heading font-bold flex items-center gap-3">
                    <div className="p-2 bg-brand-cyan/20 rounded-lg text-brand-cyan">
                        <Activity className="w-6 h-6" />
                    </div>
                    Healthcare Module
                </h1>
                <p className="text-white/60 mt-2">Get general health guidance and informational explanations securely.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <InputCard title="AI Doctor Consultation">
                    <VideoPanel
                        iframeSrc="https://embed.liveavatar.com/v1/d6071c32-7ad1-4acf-bf4c-4dffbd61d122"
                        domainName="Healthcare"
                        avatarName="Dr. AI"
                        className="h-[400px]"
                    />
                </InputCard>

                <div className="flex flex-col gap-6">
                    <InputCard title="Query Configuration">
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="block text-sm font-medium text-white/70 mb-2">Category</label>
                                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-cyan/50 appearance-none">
                                    <option value="general">General Symptoms</option>
                                    <option value="nutrition">Diet & Nutrition</option>
                                    <option value="mental">Mental Wellness</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-white/70 mb-2">Language</label>
                                <LanguageSelector />
                            </div>
                        </div>

                        <label className="block text-sm font-medium text-white/70 mb-2">Health Question / Symptoms</label>
                        <div className="relative">
                            <textarea
                                rows={3}
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Describe what you're experiencing..."
                                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-brand-cyan/50 resize-none placeholder:text-white/30"
                            />
                            <button
                                onClick={handleHealthQuery}
                                className="absolute bottom-4 right-4 p-2 rounded-lg bg-brand-cyan text-brand-dark hover:bg-[#00cce6] transition-colors shadow-[0_0_15px_rgba(0,229,255,0.4)]"
                            >
                                <Zap className="w-4 h-4 fill-current" />
                            </button>
                        </div>
                    </InputCard>

                    <InputCard title="AI Analysis Output" className="flex-1">
                        <div className="h-full min-h-[120px] rounded-xl bg-black/40 border border-white/5 p-4 text-sm text-white/80">
                            {outputHtml ? (
                                <div dangerouslySetInnerHTML={{ __html: outputHtml }} className="space-y-2 leading-relaxed" />
                            ) : (
                                <p className="text-white/30 italic flex items-center justify-center h-full">Waiting for query input...</p>
                            )}
                        </div>
                    </InputCard>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.map((cat, i) => (
                    <div key={i} className="p-6 rounded-2xl glass-panel border border-white/10 hover:border-white/20 transition-colors flex flex-col items-center justify-center text-center gap-3 cursor-pointer group">
                        <cat.icon className={`w-8 h-8 ${cat.color} group-hover:scale-110 transition-transform`} />
                        <span className="font-medium text-sm">{cat.title}</span>
                    </div>
                ))}
            </div>
        </PageLayout>
    );
}
