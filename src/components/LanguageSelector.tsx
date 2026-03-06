"use client";

import { useState } from "react";
import { ChevronDown, Globe } from "lucide-react";
import { clsx } from "clsx";

export function LanguageSelector() {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState("English");

    const languages = ["English", "Hindi", "Tamil", "Telugu", "Bengali", "Marathi", "Gujarati"];

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass-panel border border-white/10 hover:bg-white/5 transition-all outline-none"
            >
                <Globe className="w-4 h-4 text-brand-cyan" />
                <span className="text-sm font-medium">{selected}</span>
                <ChevronDown className={clsx("w-4 h-4 text-white/50 transition-transform", isOpen && "rotate-180")} />
            </button>

            {isOpen && (
                <div className="absolute top-full left-0 mt-2 w-40 p-2 rounded-xl glass-panel border border-white/10 shadow-xl z-50">
                    {languages.map(lang => (
                        <button
                            key={lang}
                            onClick={() => {
                                setSelected(lang);
                                setIsOpen(false);
                            }}
                            className={clsx(
                                "w-full text-left px-3 py-2 text-sm rounded-lg transition-colors",
                                selected === lang ? "bg-brand-blue/20 text-brand-cyan font-medium" : "text-white/70 hover:bg-white/5"
                            )}
                        >
                            {lang}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
