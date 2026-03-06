"use client";

import { MetricsCard } from "@/components/MetricsCard";
import { InputCard } from "@/components/InputCard";
import { Activity, BookOpen, Clock, HeartPulse, ShieldCheck, Users } from "lucide-react";

export default function Dashboard() {
    const sessionLogs = [
        { id: "S-8921", domain: "Education", user: "Student_91X", duration: "45 mins", status: "Completed" },
        { id: "S-8922", domain: "Healthcare", user: "Patient_Alpha", duration: "12 mins", status: "Active" },
        { id: "S-8923", domain: "Fitness", user: "GymUser_44", duration: "28 mins", status: "Completed" },
        { id: "S-8924", domain: "Education", user: "Institution_NY", duration: "1.5 hours", status: "Active" }
    ];

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold flex items-center gap-3">
                        <div className="p-2 bg-brand-blue/20 rounded-lg text-brand-blue">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                        Institution Dashboard
                    </h1>
                    <p className="text-white/60 mt-2">Enterprise-level analytics and system oversight.</p>
                </div>

                <div className="flex gap-3">
                    <button className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors">
                        Export Report
                    </button>
                    <button className="px-4 py-2 rounded-xl bg-brand-blue text-white text-sm font-bold hover:bg-brand-blue/80 transition-colors shadow-[0_0_15px_rgba(0,119,255,0.4)]">
                        Configure Avatars
                    </button>
                </div>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <MetricsCard title="Total Active Sessions" value="1,284" trend={12.5} icon={<Users className="w-5 h-5" />} />
                <MetricsCard title="Education Usage" value="84% capacity" trend={4.2} icon={<BookOpen className="w-5 h-5" />} />
                <MetricsCard title="Healthcare Usage" value="9,420 mins" trend={-2.1} icon={<Activity className="w-5 h-5" />} />
                <MetricsCard title="System Latency" value="24ms avg" icon={<Clock className="w-5 h-5 text-emerald-400" />} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Logs Table */}
                <div className="lg:col-span-2">
                    <InputCard title="Live Session Logs" className="h-full">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm whitespace-nowrap">
                                <thead className="text-white/50 border-b border-white/10">
                                    <tr>
                                        <th className="pb-3 font-medium">Session ID</th>
                                        <th className="pb-3 font-medium">Domain</th>
                                        <th className="pb-3 font-medium">Remote User</th>
                                        <th className="pb-3 font-medium">Duration</th>
                                        <th className="pb-3 font-medium">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {sessionLogs.map((log) => (
                                        <tr key={log.id} className="hover:bg-white/5 transition-colors group">
                                            <td className="py-4 font-mono text-brand-cyan">{log.id}</td>
                                            <td className="py-4 font-medium">{log.domain}</td>
                                            <td className="py-4 text-white/70">{log.user}</td>
                                            <td className="py-4 text-white/70">{log.duration}</td>
                                            <td className="py-4">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${log.status === "Active" ? "bg-emerald-400/20 text-emerald-400 border border-emerald-400/30" : "bg-white/10 text-white/70 border border-white/10"
                                                    }`}>
                                                    {log.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <button className="w-full mt-4 py-2 text-sm text-brand-blue font-medium hover:text-brand-cyan transition-colors">
                            View All Logs &rarr;
                        </button>
                    </InputCard>
                </div>

                {/* Quick Actions & Status */}
                <div className="flex flex-col gap-6">
                    <InputCard title="System Allocation">
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-brand-blue font-medium"><BookOpen className="inline w-3 h-3 mr-1" /> Education</span>
                                    <span className="text-white/70">65%</span>
                                </div>
                                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-brand-blue w-[65%]" />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-brand-cyan font-medium"><Activity className="inline w-3 h-3 mr-1" /> Healthcare</span>
                                    <span className="text-white/70">25%</span>
                                </div>
                                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-brand-cyan w-[25%]" />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-[#ff0055] font-medium"><HeartPulse className="inline w-3 h-3 mr-1" /> Fitness</span>
                                    <span className="text-white/70">10%</span>
                                </div>
                                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-[#ff0055] w-[10%]" />
                                </div>
                            </div>
                        </div>
                    </InputCard>

                    <InputCard title="Quick Actions">
                        <div className="space-y-3">
                            <button className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-sm group">
                                <span className="font-medium">Force Sync Avatars</span>
                                <span className="text-white/30 group-hover:text-white transition-colors">&rarr;</span>
                            </button>
                            <button className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-sm group">
                                <span className="font-medium">Update Language Models</span>
                                <span className="text-white/30 group-hover:text-white transition-colors">&rarr;</span>
                            </button>
                            <button className="w-full flex items-center justify-between p-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 transition-all text-sm group">
                                <span className="font-medium">Emergency System Halt</span>
                                <ShieldCheck className="w-4 h-4" />
                            </button>
                        </div>
                    </InputCard>
                </div>
            </div>
        </div>
    );
}
