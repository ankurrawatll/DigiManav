"use client";

import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { VideoPanel } from "@/components/VideoPanel";
import { InputCard } from "@/components/InputCard";
import { LanguageSelector } from "@/components/LanguageSelector";
import { MetricsCard } from "@/components/MetricsCard";
import { BookOpen, Play, FileText, Brain, Clock, Users, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function EducationModule() {
    const [topic, setTopic] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerateLesson = () => {
        setIsGenerating(true);
        setTimeout(() => setIsGenerating(false), 2000);
    };

    const recentLessons = [
        { id: 1, title: "Quantum Physics Basics", date: "2 mins ago", icon: Brain },
        { id: 2, title: "Indian History: Maurya Empire", date: "1 hour ago", icon: BookOpen },
        { id: 3, title: "Introduction to Calculus", date: "3 hours ago", icon: FileText }
    ];

    const educationMetrics = [
        { label: "AI Accuracy", value: "99.4%", icon: Brain, color: "text-brand-blue" },
        { label: "Gen-Latency", value: "120ms", icon: Clock, iconColor: "text-brand-cyan" },
        { label: "Student Engagement", value: "High", icon: Users, iconColor: "text-brand-cyan" }
    ];

    return (
        <PageLayout>
            <div className="mb-10 text-center lg:text-left">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-blue/10 border border-brand-blue/20 text-brand-blue text-sm font-medium mb-4"
                >
                    <Sparkles className="w-4 h-4" />
                    Multimodal Learning Engine
                </motion.div>
                <h1 className="text-4xl md:text-5xl font-heading font-black text-gradient from-brand-blue to-white mb-4">
                    Virtual Classroom
                </h1>
                <p className="text-white/60 text-lg max-w-2xl">
                    Experience the future of education with real-time AI digital humans delivering personalized, low-latency lectures.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {educationMetrics.map((metric, i) => (
                    <MetricsCard 
                        key={i} 
                        title={metric.label} 
                        value={metric.value} 
                        icon={<metric.icon className={`w-5 h-5 ${metric.color || 'text-brand-cyan'}`} />}
                        className="glass-panel border-white/5 hover:border-brand-blue/30 transition-all duration-300"
                    />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
                <div className="lg:col-span-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <InputCard title="Immersive Lecture Panel">
                            <VideoPanel
                                iframeSrc="https://embed.liveavatar.com/v1/4b61c77a-81e9-4fd3-9abc-23460f356fb3"
                                domainName="Education"
                                avatarName="Professor Aditi"
                                className="h-[550px]"
                            />
                        </InputCard>
                    </motion.div>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-8">
                    <InputCard title="Lesson Synthesis">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-3">Academic Stream</label>
                                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-sm text-white focus:outline-none focus:border-brand-blue/50 focus:ring-1 focus:ring-brand-blue/50 appearance-none transition-all">
                                    <option value="science">Fundamental Sciences</option>
                                    <option value="math">Advanced Mathematics</option>
                                    <option value="history">Historical Contexts</option>
                                    <option value="language">Linguistic Studies</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-3">Instructional Language</label>
                                <LanguageSelector />
                            </div>

                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-3">Specific Topic Focus</label>
                                <input
                                    type="text"
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    placeholder="e.g. Astrophysics, Linear Algebra..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-sm text-white focus:outline-none focus:border-brand-blue/50 placeholder:text-white/20 transition-all"
                                />
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleGenerateLesson}
                                disabled={isGenerating}
                                className="w-full py-5 rounded-xl bg-gradient-to-r from-brand-blue to-brand-cyan text-black font-black flex items-center justify-center gap-3 hover:shadow-[0_0_30px_rgba(0,119,255,0.4)] transition-all disabled:opacity-50 mt-2"
                            >
                                {isGenerating ? (
                                    <span className="flex items-center gap-2">
                                        <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                        Synthesizing...
                                    </span>
                                ) : (
                                    <>
                                        <Play className="w-5 h-5 fill-current" />
                                        ACTIVATE LECTURE
                                    </>
                                )}
                            </motion.button>
                        </div>
                    </InputCard>

                    <InputCard title="Knowledge Hub">
                        <div className="space-y-3">
                            {recentLessons.map((lesson) => (
                                <motion.div 
                                    key={lesson.id} 
                                    whileHover={{ x: 5 }}
                                    className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-brand-blue/30 transition-all flex items-start gap-4 cursor-pointer group"
                                >
                                    <div className="p-2.5 bg-white/5 rounded-lg group-hover:bg-brand-blue/20 group-hover:text-brand-cyan transition-all">
                                        <lesson.icon className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1 overflow-hidden">
                                        <h4 className="text-sm font-bold text-white/90 group-hover:text-white truncate transition-colors">{lesson.title}</h4>
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-white/30 group-hover:text-brand-blue/70 transition-colors uppercase">{lesson.date}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </InputCard>
                </div>
            </div>
        </PageLayout>
    );
}
