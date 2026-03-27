"use client";

import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { VideoPanel } from "@/components/VideoPanel";
import { InputCard } from "@/components/InputCard";
import { LanguageSelector } from "@/components/LanguageSelector";
import { MetricsCard } from "@/components/MetricsCard";
import { Activity, Apple, Baby, Heart, ShieldAlert, Zap, ShieldCheck, Clock, CheckCircle2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function HealthcareModule() {
    const [query, setQuery] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [outputHtml, setOutputHtml] = useState("");

    const handleHealthQuery = () => {
        setIsAnalyzing(true);
        setTimeout(() => {
            setOutputHtml("<p className='text-emerald-400 font-bold'>Analysis Complete:</p><p className='mt-2'>Your symptoms suggest mild seasonal transition fatigue. <br/><br/><span className='text-white/60 text-xs italic'>Recommendation: Increase hydration and monitor temperature. This is an AI advisory and not a definitive medical diagnosis.</span></p>");
            setIsAnalyzing(false);
        }, 1500);
    };

    const healthcareMetrics = [
        { label: "Clinical Privacy", value: "E2E Secured", icon: ShieldCheck, color: "text-emerald-400" },
        { label: "Diag-Confidence", value: "97.2%", icon: Activity, color: "text-brand-cyan" },
        { label: "Med-Latency", value: "0.8s", icon: Clock, color: "text-brand-cyan" }
    ];

    const categories = [
        { title: "Nutrition", icon: Apple, color: "text-emerald-400" },
        { title: "Maternal Health", icon: Baby, color: "text-blue-400" },
        { title: "Cardiology", icon: Heart, color: "text-rose-400" },
        { title: "Emergency", icon: ShieldAlert, color: "text-orange-400" }
    ];

    return (
        <PageLayout>
            <div className="mb-10 text-center lg:text-left">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-sm font-medium mb-4"
                >
                    <ShieldCheck className="w-4 h-4" />
                    HIPAA-Compliant AI Node
                </motion.div>
                <h1 className="text-4xl md:text-5xl font-heading font-black text-gradient from-brand-cyan to-white mb-4">
                    Digital Healthcare
                </h1>
                <p className="text-white/60 text-lg max-w-2xl">
                    Secure, real-time medical guidance powered by multilingual AI digital humans for accessible healthcare globally.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {healthcareMetrics.map((metric, i) => (
                    <MetricsCard 
                        key={i} 
                        title={metric.label} 
                        value={metric.value} 
                        icon={<metric.icon className={`w-5 h-5 ${metric.color}`} />}
                        className="glass-panel border-white/5 hover:border-brand-cyan/30 transition-all duration-300"
                    />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
                <InputCard title="Expert Consultation Avatar">
                    <VideoPanel
                        iframeSrc="https://embed.liveavatar.com/v1/d6071c32-7ad1-4acf-bf4c-4dffbd61d122"
                        domainName="Healthcare"
                        avatarName="Dr. Sarah AI"
                        className="h-[450px]"
                    />
                </InputCard>

                <div className="flex flex-col gap-8">
                    <InputCard title="Diagnostic Query Input">
                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-3">Clinical Dept.</label>
                                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-sm text-white focus:outline-none focus:border-brand-cyan/50 appearance-none">
                                    <option value="general">Internal Medicine</option>
                                    <option value="nutrition">Dietetics & Nutrition</option>
                                    <option value="mental">Neuro-Psychiatry</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-3">Prefered Dialect</label>
                                <LanguageSelector />
                            </div>
                        </div>

                        <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-3">Symptom Description</label>
                        <div className="relative">
                            <textarea
                                rows={4}
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Describe your symptoms in detail..."
                                className="w-full bg-white/5 border border-white/10 rounded-xl p-5 text-sm text-white focus:outline-none focus:border-brand-cyan/50 resize-none placeholder:text-white/20 transition-all"
                            />
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleHealthQuery}
                                disabled={isAnalyzing || !query}
                                className="absolute bottom-4 right-4 p-3 rounded-xl bg-brand-cyan text-brand-dark hover:shadow-[0_0_20px_rgba(0,229,255,0.5)] transition-all disabled:opacity-50"
                            >
                                {isAnalyzing ? <div className="w-5 h-5 border-2 border-brand-dark/30 border-t-brand-dark rounded-full animate-spin" /> : <Zap className="w-5 h-5 fill-current" />}
                            </motion.button>
                        </div>
                    </InputCard>

                    <InputCard title="Deep-Analysis Findings" className="flex-1">
                        <div className="h-full min-h-[150px] rounded-xl bg-black/40 border border-white/5 p-6 text-sm text-white/80 relative overflow-hidden">
                            {outputHtml ? (
                                <motion.div 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    dangerouslySetInnerHTML={{ __html: outputHtml }} 
                                    className="relative z-10 leading-relaxed" 
                                />
                            ) : (
                                <div className="flex flex-col items-center justify-center h-full text-white/20 gap-3">
                                    <CheckCircle2 className="w-8 h-8 opacity-10" />
                                    <p className="italic font-medium">Awaiting Symptom Stream...</p>
                                </div>
                            )}
                            <div className="absolute top-0 right-0 p-4 opacity-5">
                                <Sparkles className="w-20 h-20" />
                            </div>
                        </div>
                    </InputCard>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {categories.map((cat, i) => (
                    <motion.div 
                        key={i} 
                        whileHover={{ y: -5 }}
                        className="p-8 rounded-3xl glass-panel border border-white/5 hover:border-brand-cyan/20 transition-all flex flex-col items-center justify-center text-center gap-4 cursor-pointer group"
                    >
                        <div className={`p-4 rounded-2xl bg-white/5 group-hover:bg-brand-cyan/10 transition-all`}>
                            <cat.icon className={`w-10 h-10 ${cat.color} group-hover:scale-110 transition-transform`} />
                        </div>
                        <span className="font-bold text-sm tracking-wide text-white/70 group-hover:text-white">{cat.title}</span>
                    </motion.div>
                ))}
            </div>
        </PageLayout>
    );
}
