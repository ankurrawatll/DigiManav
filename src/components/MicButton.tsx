"use client";

import { useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { clsx } from "clsx";

interface MicButtonProps {
    onToggle: (isRecording: boolean) => void;
    className?: string;
}

export function MicButton({ onToggle, className }: MicButtonProps) {
    const [isRecording, setIsRecording] = useState(false);

    const handleClick = () => {
        const newState = !isRecording;
        setIsRecording(newState);
        onToggle(newState);
    };

    return (
        <button
            onClick={handleClick}
            className={clsx(
                "relative flex items-center justify-center rounded-full transition-all duration-300 w-16 h-16 group outline-none",
                isRecording
                    ? "bg-brand-cyan text-brand-dark shadow-[0_0_30px_rgba(0,229,255,0.6)]"
                    : "bg-white/10 text-white hover:bg-white/20 border border-white/20 backdrop-blur-md",
                className
            )}
        >
            {isRecording && (
                <>
                    <span className="absolute inset-0 rounded-full border border-brand-cyan animate-ping opacity-75"></span>
                    <span className="absolute -inset-2 rounded-full border border-brand-cyan/50 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] opacity-50"></span>
                </>
            )}
            {isRecording ? <Mic className="w-8 h-8" /> : <MicOff className="w-8 h-8 opacity-70 group-hover:opacity-100" />}
        </button>
    );
}
