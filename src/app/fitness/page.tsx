"use client";

import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { VideoPanel } from "@/components/VideoPanel";
import { InputCard } from "@/components/InputCard";
import { MetricsCard } from "@/components/MetricsCard";
import { HeartPulse, Dumbbell, Timer, Flame, Zap, Trophy, TrendingUp, Activity, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function FitnessModule() {
    const [exerciseQuery, setExerciseQuery] = useState("");
    const [explanation, setExplanation] = useState("");
    const [isExplaining, setIsExplaining] = useState(false);

    const handleExplainExercise = () => {
        setIsExplaining(true);
        setTimeout(() => {
            setExplanation("Stand with feet shoulder-width apart. Keep your back straight, bend your knees and lower your hips as if sitting in a chair. Push back up through your heels with explosive force.");
            setIsExplaining(false);
        }, 1200);
    };

    const fitnessMetrics = [
        { label: "Form Accuracy", value: "98.5%", icon: Trophy, color: "text-brand-purple" },
        { label: "Calorie Burn", value: "750/hr", icon: Flame, color: "text-orange-500" },
        { label: "Heart Simulation", value: "145 BPM", icon: HeartPulse, color: "text-rose-500" }
    ];

    const workoutTypes = [
        { title: "Hypertrophy", icon: Dumbbell, color: "from-brand-purple to-brand-blue" },
        { title: "Cardio Flux", icon: Activity, color: "from-brand-cyan to-brand-blue" },
        { title: "Kinetics", icon: Timer, color: "from-emerald-400 to-teal-500" },
        { title: "HIIT Elite", icon: Flame, color: "from-[#ff0055] to-orange-500" }
    ];

    return (
        <PageLayout>
            <div className="mb-10 text-center lg:text-left">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-sm font-black mb-4 uppercase tracking-tighter"
                >
                    <Zap className="w-4 h-4 fill-current" />
                    High-Intensity AI Coach
                </motion.div>
                <h1 className="text-4xl md:text-5xl font-heading font-black text-gradient from-brand-purple to-white mb-4">
                    Precision Fitness
                </h1>
                <p className="text-white/60 text-lg max-w-2xl">
                    Push your limits with real-time biometric tracking and posture correction delivered by elite AI digital athletic coaches.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {fitnessMetrics.map((metric, i) => (
                    <MetricsCard 
                        key={i} 
                        title={metric.label} 
                        value={metric.value} 
                        icon={<metric.icon className={`w-5 h-5 ${metric.color}`} />}
                        className="glass-panel border-white/5 hover:border-brand-purple/30 transition-all duration-300"
                    />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
                {/* Sidebar for workout types */}
                <div className="lg:col-span-3 flex flex-col gap-6">
                    <InputCard title="Training Regimes" className="h-full">
                        <div className="flex flex-col gap-4">
                            {workoutTypes.map((type, i) => (
                                <motion.button 
                                    key={i} 
                                    whileHover={{ x: 8, scale: 1.02 }}
                                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-purple/30 transition-all text-left group"
                                >
                                    <div className={`p-3 rounded-xl bg-gradient-to-br ${type.color} text-white shadow-lg shadow-black/20`}>
                                        <type.icon className="w-5 h-5" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="font-black text-xs uppercase tracking-widest text-white/40 group-hover:text-brand-purple/70 transition-colors">Program</span>
                                        <span className="font-bold text-sm text-white/90 group-hover:text-white">{type.title}</span>
                                    </div>
                                </motion.button>
                            ))}
                        </div>
                    </InputCard>
                </div>

                {/* Main Content Area */}
                <div className="lg:col-span-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <InputCard title="Live Athletic Stream" className="h-full">
                            <VideoPanel
                                iframeSrc="https://embed.liveavatar.com/v1/dba3958c-ddc9-4747-9738-5c47ee426cc7"
                                domainName="Fitness"
                                avatarName="Coach Marcus AI"
                                className="h-[500px]"
                            />
                        </InputCard>
                    </motion.div>
                </div>

                {/* Right Panel */}
                <div className="lg:col-span-3 flex flex-col gap-8">
                    <InputCard title="Neural Guidance">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-3">Muscle Target</label>
                                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-sm text-white focus:outline-none focus:border-brand-purple/50 appearance-none">
                                    <option value="legs">Lower Body (Posterior)</option>
                                    <option value="core">Core / Stabilizers</option>
                                    <option value="arms">Upper Body (Push/Pull)</option>
                                    <option value="full">Full Body Integration</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-3">Exercise Protocol</label>
                                <input
                                    type="text"
                                    value={exerciseQuery}
                                    onChange={(e) => setExerciseQuery(e.target.value)}
                                    placeholder="Explain deadlifts..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-sm text-white focus:outline-none focus:border-brand-purple/50 placeholder:text-white/20 transition-all"
                                />
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleExplainExercise}
                                disabled={isExplaining || !exerciseQuery}
                                className="w-full py-5 rounded-xl bg-gradient-to-r from-brand-purple to-[#ff0055] text-white font-black flex items-center justify-center gap-3 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all disabled:opacity-50"
                            >
                                {isExplaining ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <> <TrendingUp className="w-5 h-5" /> EXPLORE FORM</>}
                            </motion.button>
                        </div>
                    </InputCard>

                    <InputCard title="Coach Performance Feedback" className="flex-1">
                        <div className="h-full min-h-[160px] p-6 rounded-2xl bg-black/40 border-l-4 border-l-brand-purple border-white/5 text-sm text-white/80 leading-relaxed italic relative overflow-hidden">
                            {explanation ? (
                                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                    "{explanation}"
                                </motion.p>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-full text-white/20 gap-3">
                                    <TrendingUp className="w-8 h-8 opacity-10" />
                                    <p className="italic font-medium">Awaiting Protocol Input...</p>
                                </div>
                            )}
                            <div className="absolute -bottom-4 -right-4 opacity-5 pointer-events-none">
                                <Sparkles className="w-24 h-24" />
                            </div>
                        </div>
                    </InputCard>
                </div>
            </div>
        </PageLayout>
    );
}
