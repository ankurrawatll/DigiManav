"use client";

import Link from "next/link";
import { LucideIcon, ArrowRight } from "lucide-react";
import { clsx } from "clsx";

interface DomainCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    href: string;
    color: "cyan" | "blue" | "accent";
}

export function DomainCard({ title, description, icon: Icon, href, color }: DomainCardProps) {
    const colorMaps = {
        cyan: "group-hover:text-brand-cyan group-hover:drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]",
        blue: "group-hover:text-brand-blue group-hover:drop-shadow-[0_0_8px_rgba(0,119,255,0.8)]",
        accent: "group-hover:text-[#ff0055] group-hover:drop-shadow-[0_0_8px_rgba(255,0,85,0.8)]"
    };

    const borderMaps = {
        cyan: "hover:border-brand-cyan/50 hover:shadow-[0_0_50px_rgba(0,229,255,0.2)]",
        blue: "hover:border-brand-blue/50 hover:shadow-[0_0_50px_rgba(41,121,255,0.2)]",
        accent: "hover:border-brand-purple/50 hover:shadow-[0_0_50px_rgba(124,77,255,0.2)]"
    };

    const glowMaps = {
        cyan: "bg-brand-cyan/10",
        blue: "bg-brand-blue/10",
        accent: "bg-brand-purple/10"
    };

    return (
        <Link href={href} className={clsx(
            "group relative p-10 rounded-[2.5rem] bg-[#020617]/40 backdrop-blur-2xl border border-white/5 transition-all duration-700 overflow-hidden flex flex-col justify-between h-[22rem]",
            borderMaps[color]
        )}>
            {/* Background flare / Glow */}
            <div className={clsx("absolute -bottom-24 -left-24 w-64 h-64 rounded-full blur-[80px] transition-all duration-700 opacity-0 group-hover:opacity-100", glowMaps[color])} />
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/5 rounded-full blur-[50px] transition-all duration-700 group-hover:bg-white/10" />


            <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 transition-all duration-500 group-hover:scale-110 group-hover:bg-white/10 group-hover:border-white/20">
                    <Icon className={clsx("w-8 h-8 text-white/50 transition-all duration-500", colorMaps[color])} />
                </div>

                <h3 className="text-3xl font-black tracking-tight mb-4 group-hover:text-white transition-colors duration-500">{title}</h3>
                <p className="text-white/40 leading-relaxed text-sm font-medium group-hover:text-white/70 transition-colors duration-500">
                    {description}
                </p>
            </div>


            <div className="relative z-10 flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] mt-6 text-white/30 group-hover:text-brand-cyan transition-all duration-500">
                <span>View Domain</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-2" />
            </div>

        </Link>
    );
}
