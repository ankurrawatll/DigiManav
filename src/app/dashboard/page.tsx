"use client";

import { MetricsCard } from "@/components/MetricsCard";
import { InputCard } from "@/components/InputCard";
import { Activity, BookOpen, Clock, HeartPulse, ShieldCheck, Users, Zap, Globe, Cpu, Server, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
    const sessionLogs = [
        { id: "S-8921", domain: "Education", user: "Student_91X", duration: "45 mins", status: "Completed" },
        { id: "S-8922", domain: "Healthcare", user: "Patient_Alpha", duration: "12 mins", status: "Active" },
        { id: "S-8923", domain: "Fitness", user: "GymUser_44", duration: "28 mins", status: "Completed" },
        { id: "S-8924", domain: "Education", user: "Institution_NY", duration: "1.5 hours", status: "Active" }
    ];

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/5">
                <div>
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 mb-2"
                    >
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400/80">Command Center Live</span>
                    </motion.div>
                    <h1 className="text-4xl font-heading font-black text-gradient from-brand-blue to-white">
                        System Intelligence
                    </h1>
                    <p className="text-white/40 mt-1 font-medium italic">Global node orchestration & enterprise-grade analytics.</p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="hidden md:flex items-center gap-6 mr-4 border-r border-white/10 pr-8">
                        <div className="text-right">
                            <p className="text-[10px] uppercase font-bold text-white/30 tracking-widest">Global Status</p>
                            <p className="text-sm font-black text-emerald-400">OPTIMAL</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] uppercase font-bold text-white/30 tracking-widest">Active Nodes</p>
                            <p className="text-sm font-black text-brand-cyan">142/150</p>
                        </div>
                    </div>
                    <button className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                        Sync Data
                    </button>
                    <button className="px-5 py-2.5 rounded-xl bg-brand-blue text-white text-xs font-black uppercase tracking-widest hover:shadow-[0_0_20px_rgba(0,119,255,0.4)] transition-all">
                        Deploy Core
                    </button>
                </div>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <MetricsCard title="Active Synapses" value="1,284" trend={12.5} icon={<Zap className="w-5 h-5" />} className="border-brand-blue/20" />
                <MetricsCard title="Education Load" value="84.2%" trend={4.2} icon={<BookOpen className="w-5 h-5 text-brand-blue" />} />
                <MetricsCard title="Health Traffic" value="9.4k Mins" trend={-2.1} icon={<Activity className="w-5 h-5 text-brand-cyan" />} />
                <MetricsCard title="Neural Latency" value="24ms" icon={<Cpu className="w-5 h-5 text-emerald-400" />} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Main Stats Area */}
                <div className="lg:col-span-8 flex flex-col gap-8">
                    {/* Mock Chart Area */}
                    <InputCard title="AI Throughput Analysis (Real-time)">
                        <div className="h-[250px] w-full flex items-end gap-1 px-2 pt-10">
                            {[40, 65, 45, 85, 30, 95, 55, 75, 40, 90, 60, 80, 50, 65, 85, 45, 35, 70, 90, 60].map((h, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ height: 0 }}
                                    animate={{ height: `${h}%` }}
                                    transition={{ duration: 1, delay: i * 0.05 }}
                                    className={`flex-1 rounded-t-sm group relative ${i % 3 === 0 ? 'bg-brand-blue' : i % 3 === 1 ? 'bg-brand-cyan' : 'bg-brand-purple'}`}
                                >
                                    <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold px-1.5 py-0.5 rounded pointer-events-none transition-opacity">
                                        {h}%
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        <div className="flex justify-between mt-4 px-2 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">
                            <span>00:00</span>
                            <span>06:00</span>
                            <span>12:00</span>
                            <span>18:00</span>
                            <span>Present</span>
                        </div>
                    </InputCard>

                    <InputCard title="Live Synapse Stream">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm whitespace-nowrap">
                                <thead className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 border-b border-white/5">
                                    <tr>
                                        <th className="pb-4">Synapse ID</th>
                                        <th className="pb-4">Domain Context</th>
                                        <th className="pb-4">Neural User</th>
                                        <th className="pb-4">Uptime</th>
                                        <th className="pb-4 text-right">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {sessionLogs.map((log) => (
                                        <tr key={log.id} className="hover:bg-white/[0.02] transition-colors group">
                                            <td className="py-5 font-mono text-brand-cyan text-xs">{log.id}</td>
                                            <td className="py-5">
                                                <div className="flex items-center gap-2">
                                                    {log.domain === 'Education' && <BookOpen className="w-3.5 h-3.5 text-brand-blue" />}
                                                    {log.domain === 'Healthcare' && <Activity className="w-3.5 h-3.5 text-brand-cyan" />}
                                                    {log.domain === 'Fitness' && <HeartPulse className="w-3.5 h-3.5 text-brand-purple" />}
                                                    <span className="font-bold">{log.domain}</span>
                                                </div>
                                            </td>
                                            <td className="py-5 text-white/60 font-medium">{log.user}</td>
                                            <td className="py-5 text-white/60 font-medium">{log.duration}</td>
                                            <td className="py-5 text-right">
                                                <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${log.status === "Active" 
                                                    ? "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20" 
                                                    : "bg-white/5 text-white/40 border border-white/5"
                                                    }`}>
                                                    {log.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </InputCard>
                </div>

                {/* Sidebar area */}
                <div className="lg:col-span-4 flex flex-col gap-8">
                    <InputCard title="Resource Allocation">
                        <div className="space-y-6">
                            {[
                                { label: 'Education Module', val: 65, color: 'bg-brand-blue', icon: BookOpen },
                                { label: 'Healthcare Engine', val: 25, color: 'bg-brand-cyan', icon: Activity },
                                { label: 'Fitness Biometrics', val: 10, color: 'bg-brand-purple', icon: HeartPulse }
                            ].map((item, i) => (
                                <div key={i}>
                                    <div className="flex justify-between text-xs font-bold uppercase tracking-wider mb-2">
                                        <span className="text-white/50 flex items-center gap-2">
                                            <item.icon className="w-3.5 h-3.5" /> {item.label}
                                        </span>
                                        <span className="text-white">{item.val}%</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: `${item.val}%` }}
                                            transition={{ duration: 1.5, delay: 0.5 + i * 0.1 }}
                                            className={`h-full ${item.color} shadow-[0_0_10px_rgba(0,119,255,0.3)]`} 
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-2 gap-4">
                            <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                                <p className="text-[10px] font-bold text-white/30 uppercase mb-1">GPU Load</p>
                                <p className="text-lg font-black text-brand-purple">42%</p>
                            </div>
                            <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                                <p className="text-[10px] font-bold text-white/30 uppercase mb-1">VRAM Usage</p>
                                <p className="text-lg font-black text-brand-cyan">18GB</p>
                            </div>
                        </div>
                    </InputCard>

                    <InputCard title="Operational Controls">
                        <div className="grid grid-cols-1 gap-3">
                            <button className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-blue/30 transition-all group">
                                <div className="p-2 bg-brand-blue/10 rounded-lg group-hover:bg-brand-blue/20 transition-colors">
                                    <Server className="w-4 h-4 text-brand-blue" />
                                </div>
                                <span className="font-bold text-sm">Synchronize Nodes</span>
                            </button>
                            <button className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-cyan/30 transition-all group">
                                <div className="p-2 bg-brand-cyan/10 rounded-lg group-hover:bg-brand-cyan/20 transition-colors">
                                    <Globe className="w-4 h-4 text-brand-cyan" />
                                </div>
                                <span className="font-bold text-sm">Toggle Global Access</span>
                            </button>
                            <button className="flex items-center gap-3 p-4 rounded-2xl bg-rose-500/5 border border-rose-500/10 hover:bg-rose-500/10 transition-all group">
                                <div className="p-2 bg-rose-500/10 rounded-lg group-hover:bg-rose-500/20 transition-colors">
                                    <ShieldCheck className="w-4 h-4 text-rose-500" />
                                </div>
                                <span className="font-bold text-sm text-rose-500/80">Secure System Halt</span>
                            </button>
                        </div>
                    </InputCard>
                </div>
            </div>
        </div>
    );
}
