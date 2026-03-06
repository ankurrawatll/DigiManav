"use client";

import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";

interface Message {
    id: string;
    sender: "user" | "avatar";
    text: string;
}

export function ChatBox() {
    const [messages, setMessages] = useState<Message[]>([
        { id: "1", sender: "avatar", text: "Namaste! I am DigiManav. How can I help you today?" }
    ]);
    const [inputValue, setInputValue] = useState("");
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        setMessages(prev => [...prev, { id: Date.now().toString(), sender: "user", text: inputValue }]);
        setInputValue("");

        // Simulate thinking and response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: (Date.now() + 1).toString(),
                sender: "avatar",
                text: "I am processing your query. Please give me a moment to respond accurately."
            }]);
        }, 1500);
    };

    return (
        <div className="flex flex-col h-full rounded-2xl glass-panel border border-white/10 overflow-hidden">
            <div className="p-4 border-b border-white/10 bg-white/5">
                <h3 className="font-heading font-semibold text-lg flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse"></span>
                    Live Transcription
                </h3>
            </div>

            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-4 space-y-4 hide-scrollbar"
            >
                {messages.map(msg => (
                    <div
                        key={msg.id}
                        className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                        <div
                            className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${msg.sender === "user"
                                    ? "bg-brand-blue/20 border border-brand-blue/30 text-white rounded-tr-sm"
                                    : "bg-white/5 border border-white/10 text-white/90 rounded-tl-sm"
                                }`}
                        >
                            {msg.text}
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-4 border-t border-white/10 bg-black/20">
                <div className="relative flex items-center">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        placeholder="Type your message..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-brand-cyan/50 focus:ring-1 focus:ring-brand-cyan/50 transition-all placeholder:text-white/30"
                    />
                    <button
                        onClick={handleSend}
                        className="absolute right-2 p-2 rounded-lg bg-brand-blue/80 hover:bg-brand-blue text-white transition-colors"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
