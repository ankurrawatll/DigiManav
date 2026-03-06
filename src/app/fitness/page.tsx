"use client";

import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { VideoPanel } from "@/components/VideoPanel";
import { InputCard } from "@/components/InputCard";
import { HeartPulse, Dumbbell, Timer, Flame } from "lucide-react";

export default function FitnessModule() {
    const [exerciseQuery, setExerciseQuery] = useState("");
    const [explanation, setExplanation] = useState("");

    // Stub function
    const handleExplainExercise = () => {
        setExplanation("Stand with feet shoulder-width apart. Keep your back straight, bend your knees and lower your hips as if sitting in a chair. Push back up through your heels.");
    };

    const workoutTypes = [
        { title: "Strength", icon: Dumbbell, color: "from-orange-500 to-red-500" },
        { title: "Cardio", icon: HeartPulse, color: "from-brand-cyan to-brand-blue" },
        { title: "Flexibility", icon: Timer, color: "from-emerald-400 to-teal-500" },
        { title: "HIIT", icon: Flame, color: "from-pink-500 to-rose-500" }
    ];

    return (
        <PageLayout>
            <div className="mb-8">
                <h1 className="text-3xl font-heading font-bold flex items-center gap-3">
                    <div className="p-2 bg-[#ff0055]/20 rounded-lg text-[#ff0055]">
                        <HeartPulse className="w-6 h-6" />
                    </div>
                    Fitness Module
                </h1>
                <p className="text-white/60 mt-2">Get exercise guidance and workout combinations driven by AI.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Sidebar for workout types */}
                <div className="lg:col-span-3 flex flex-col gap-4">
                    <InputCard title="Workout Types" className="h-full">
                        <div className="flex flex-col gap-3">
                            {workoutTypes.map((type, i) => (
                                <button key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 transition-all text-left group">
                                    <div className={`p-2 rounded-lg bg-gradient-to-br ${type.color} text-white`}>
                                        <type.icon className="w-4 h-4" />
                                    </div>
                                    <span className="font-medium text-sm group-hover:text-white text-white/80">{type.title}</span>
                                </button>
                            ))}
                        </div>
                    </InputCard>
                </div>

                {/* Main Content Area */}
                <div className="lg:col-span-6">
                    <InputCard title="Live Coach Video" className="h-full">
                        <VideoPanel
                            iframeSrc="https://embed.liveavatar.com/v1/dba3958c-ddc9-4747-9738-5c47ee426cc7"
                            domainName="Fitness"
                            avatarName="Coach AI"
                            className="h-[450px]"
                        />
                    </InputCard>
                </div>

                {/* Right Panel */}
                <div className="lg:col-span-3 flex flex-col gap-6">
                    <InputCard title="Guide Me">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-white/70 mb-2">Target Muscle</label>
                                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ff0055]/50 appearance-none">
                                    <option value="legs">Legs / Lower Body</option>
                                    <option value="core">Core / Abs</option>
                                    <option value="arms">Arms / Upper Body</option>
                                    <option value="full">Full Body</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-white/70 mb-2">Exercise Query</label>
                                <input
                                    type="text"
                                    value={exerciseQuery}
                                    onChange={(e) => setExerciseQuery(e.target.value)}
                                    placeholder="Explain squats..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ff0055]/50 placeholder:text-white/30"
                                />
                            </div>

                            <button
                                onClick={handleExplainExercise}
                                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#ff0055] to-orange-500 text-white font-bold flex items-center justify-center gap-2 hover:opacity-90 shadow-[0_0_15px_rgba(255,0,85,0.4)] transition-all"
                            >
                                Explain Exercise
                            </button>
                        </div>
                    </InputCard>

                    <InputCard title="Coach Feedback" className="flex-1">
                        <div className="h-full min-h-[150px] p-4 rounded-xl bg-black/40 border border-white/5 border-l-4 border-l-[#ff0055] text-sm text-white/80 leading-relaxed italic">
                            {explanation ? `"${explanation}"` : "Awaiting selection to provide coaching tips..."}
                        </div>
                    </InputCard>
                </div>

            </div>
        </PageLayout>
    );
}
