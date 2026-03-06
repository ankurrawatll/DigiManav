"use client";

import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { VideoPanel } from "@/components/VideoPanel";
import { InputCard } from "@/components/InputCard";
import { LanguageSelector } from "@/components/LanguageSelector";
import { BookOpen, Play, FileText } from "lucide-react";

export default function EducationModule() {
    const [topic, setTopic] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);

    // Stub function as required
    const handleGenerateLesson = () => {
        setIsGenerating(true);
        setTimeout(() => setIsGenerating(false), 2000);
    };

    const recentLessons = [
        { id: 1, title: "Quantum Physics Basics", date: "2 mins ago" },
        { id: 2, title: "Indian History: Maurya Empire", date: "1 hour ago" },
        { id: 3, title: "Introduction to Calculus", date: "3 hours ago" }
    ];

    return (
        <PageLayout>
            <div className="mb-8">
                <h1 className="text-3xl font-heading font-bold flex items-center gap-3">
                    <div className="p-2 bg-brand-blue/20 rounded-lg text-brand-blue">
                        <BookOpen className="w-6 h-6" />
                    </div>
                    Education Module
                </h1>
                <p className="text-white/60 mt-2">Generate AI-powered multimodal lectures in real-time.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
                <div className="lg:col-span-8">
                    <InputCard title="Virtual Classroom">
                        <VideoPanel
                            iframeSrc="https://embed.liveavatar.com/v1/4b61c77a-81e9-4fd3-9abc-23460f356fb3"
                            domainName="Education"
                            avatarName="Professor Aditi"
                            className="h-[500px]"
                        />
                    </InputCard>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-6">
                    <InputCard title="Lesson Configuration">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-white/70 mb-2">Subject Area</label>
                                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-blue/50 focus:ring-1 focus:ring-brand-blue/50 appearance-none">
                                    <option value="science">Science & Technology</option>
                                    <option value="math">Mathematics</option>
                                    <option value="history">History & Culture</option>
                                    <option value="language">Languages</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-white/70 mb-2">Instruction Language</label>
                                <LanguageSelector />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-white/70 mb-2">Specific Topic</label>
                                <input
                                    type="text"
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    placeholder="e.g. Thermodynamics, Algebra..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-blue/50 placeholder:text-white/30"
                                />
                            </div>

                            <button
                                onClick={handleGenerateLesson}
                                disabled={isGenerating}
                                className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-blue to-brand-cyan text-black font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50 mt-4 shadow-[0_0_20px_rgba(0,119,255,0.3)]"
                            >
                                {isGenerating ? "Generating Lesson..." : <><Play className="w-4 h-4" /> Generate Lesson</>}
                            </button>
                        </div>
                    </InputCard>
                </div>
            </div>

            <InputCard title="Recently Generated Lessons">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {recentLessons.map((lesson) => (
                        <div key={lesson.id} className="p-4 rounded-xl glass-panel border border-white/5 hover:border-brand-blue/30 transition-colors flex items-start gap-3 cursor-pointer group">
                            <div className="p-2 bg-white/5 rounded-lg group-hover:bg-brand-blue/20 group-hover:text-brand-cyan transition-colors">
                                <FileText className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-sm font-medium text-white/90 group-hover:text-white transition-colors">{lesson.title}</h4>
                                <p className="text-xs text-white/50">{lesson.date}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </InputCard>
        </PageLayout>
    );
}
