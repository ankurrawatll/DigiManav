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
        cyan: "hover:border-brand-cyan/50 hover:shadow-[0_0_30px_rgba(0,229,255,0.2)]",
        blue: "hover:border-brand-blue/50 hover:shadow-[0_0_30px_rgba(0,119,255,0.2)]",
        accent: "hover:border-[#ff0055]/50 hover:shadow-[0_0_30px_rgba(255,0,85,0.2)]"
    };

    return (
        <Link href={href} className={clsx(
            "group relative p-8 rounded-3xl glass-panel border border-white/10 transition-all duration-500 overflow-hidden flex flex-col justify-between h-72",
            borderMaps[color]
        )}>
            {/* Background flare */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/5 rounded-full blur-[50px] transition-all duration-500 group-hover:bg-white/10" />

            <div>
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:bg-white/10">
                    <Icon className={clsx("w-7 h-7 text-white/70 transition-all duration-300", colorMaps[color])} />
                </div>

                <h3 className="text-2xl font-heading font-bold mb-3">{title}</h3>
                <p className="text-white/60 leading-relaxed text-sm">
                    {description}
                </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold tracking-wide mt-4 text-white/50 group-hover:text-white transition-colors duration-300">
                <span>ENTER MODULE</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
        </Link>
    );
}
