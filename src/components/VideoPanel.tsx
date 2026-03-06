"use client";

import { clsx } from "clsx";
import { Maximize2, Mic, Volume2 } from "lucide-react";

interface VideoPanelProps {
    iframeSrc: string;
    domainName: string;
    avatarName: string;
    className?: string;
}

export function VideoPanel({ iframeSrc, domainName, avatarName, className }: VideoPanelProps) {
    return (
        <div className={clsx("relative w-full overflow-hidden rounded-2xl glass-panel neon-border flex flex-col group", className)}>
            <div className="absolute top-4 left-4 z-10 flex gap-2">
                <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/30 backdrop-blur-md">
                    {domainName}
                </span>
                <span className="px-3 py-1 text-xs font-bold rounded-full bg-black/40 text-white/90 border border-white/10 backdrop-blur-md">
                    {avatarName}
                </span>
            </div>

            <div className="absolute top-4 right-4 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="p-2 rounded-full glass-btn text-white/70 hover:text-white">
                    <Volume2 className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-full glass-btn text-white/70 hover:text-white">
                    <Maximize2 className="w-4 h-4" />
                </button>
            </div>

            <div className="flex-1 w-full bg-black relative">
                <iframe
                    src={iframeSrc}
                    allow="microphone"
                    title={`${domainName} LiveAvatar Embed`}
                    className="absolute inset-0 w-full h-full border-0"
                    style={{ aspectRatio: "16/9" }}
                ></iframe>

                {/* Subtitle Strip Overlay Placeholder */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] md:w-[80%] p-3 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-center">
                    <p className="text-sm md:text-base font-medium text-white/90">
                        Waiting for audio input...
                    </p>
                </div>
            </div>

            {/* Visual audio visualizer line */}
            <div className="h-1 w-full bg-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-brand-cyan to-transparent animate-[pulse_2s_ease-in-out_infinite]" />
            </div>
        </div>
    );
}
