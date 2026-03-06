"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Activity, HeartPulse, LayoutDashboard, Settings, Users, Database } from "lucide-react";
import { clsx } from "clsx";

export function Sidebar() {
    const pathname = usePathname();

    const navItems = [
        { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
        { name: "Education Logs", href: "/dashboard/education", icon: BookOpen },
        { name: "Healthcare Logs", href: "/dashboard/healthcare", icon: Activity },
        { name: "Fitness Logs", href: "/dashboard/fitness", icon: HeartPulse },
        { name: "Users", href: "/dashboard/users", icon: Users },
        { name: "System Config", href: "/dashboard/config", icon: Database },
        { name: "Settings", href: "/dashboard/settings", icon: Settings },
    ];

    return (
        <aside className="w-64 h-screen fixed left-0 top-0 pt-24 glass-panel border-r border-white/10 hidden lg:flex flex-col">
            <div className="flex-1 px-4 py-4 space-y-2 overflow-y-auto hide-scrollbar">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={clsx(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300",
                                isActive
                                    ? "bg-brand-blue/10 text-brand-cyan border border-brand-cyan/20 shadow-[0_0_10px_rgba(0,229,255,0.1)]"
                                    : "text-white/60 hover:text-white hover:bg-white/5"
                            )}
                        >
                            <item.icon className="w-5 h-5" />
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </div>
            <div className="p-4 border-t border-white/10">
                <div className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl border border-white/5">
                    <div className="w-8 h-8 rounded-full bg-brand-blue/50 flex items-center justify-center">
                        <span className="font-bold text-sm">AD</span>
                    </div>
                    <div className="flex-1">
                        <p className="text-sm font-bold">Admin Portal</p>
                        <p className="text-xs text-white/50">Enterprise Level</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
