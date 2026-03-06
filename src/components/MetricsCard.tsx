"use client";

import { ReactNode } from "react";
import { clsx } from "clsx";
import { TrendingUp, TrendingDown } from "lucide-react";

interface MetricsCardProps {
    title: string;
    value: string;
    trend?: number;
    icon: ReactNode;
    className?: string;
}

export function MetricsCard({ title, value, trend, icon, className }: MetricsCardProps) {
    const isPositive = trend && trend >= 0;

    return (
        <div className={clsx("p-6 rounded-2xl glass-panel border border-white/10 relative overflow-hidden", className)}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/10 rounded-full blur-3xl -mr-10 -mt-10" />

            <div className="flex justify-between items-start mb-4 relative z-10">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-brand-cyan">
                    {icon}
                </div>
                {trend !== undefined && (
                    <div className={clsx(
                        "flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full",
                        isPositive ? "text-emerald-400 bg-emerald-400/10" : "text-rose-400 bg-rose-400/10"
                    )}>
                        {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {Math.abs(trend)}%
                    </div>
                )}
            </div>

            <div className="relative z-10">
                <h4 className="text-white/60 text-sm font-medium mb-1">{title}</h4>
                <div className="text-3xl font-heading font-bold text-white tracking-tight">{value}</div>
            </div>
        </div>
    );
}
