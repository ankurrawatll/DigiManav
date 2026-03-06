"use client";

import { clsx } from "clsx";

interface InputCardProps {
    title: string;
    children: React.ReactNode;
    className?: string;
}

export function InputCard({ title, children, className }: InputCardProps) {
    return (
        <div className={clsx("p-6 rounded-2xl glass-panel border border-white/10 w-full", className)}>
            <h3 className="text-lg font-heading font-semibold mb-4 text-white/90 flex items-center gap-2 before:content-[''] before:w-1 before:h-4 before:bg-brand-cyan before:block before:rounded-full">
                {title}
            </h3>
            <div className="flex flex-col gap-4">
                {children}
            </div>
        </div>
    );
}
