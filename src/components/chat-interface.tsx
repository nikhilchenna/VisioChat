"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Image as ImageIcon, Loader2, Bot, User, Trash2 } from "lucide-react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import clsx from "clsx";

interface Message {
    role: "user" | "model";
    content: string;
    image?: string;
}

export default function ChatInterface({ compact = false }: { compact?: boolean }) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setSelectedImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSend = async () => {
        if ((!input.trim() && !selectedImage) || isLoading) return;

        const userMessage: Message = {
            role: "user",
            content: input,
            image: selectedImage || undefined,
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setSelectedImage(null);
        setIsLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    history: messages.map(m => ({
                        role: m.role,
                        content: m.content
                    })),
                    message: input,
                    image: userMessage.image,
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "Failed to fetch response");
            }

            const reader = response.body?.getReader();
            if (!reader) throw new Error("No reader available");

            const botMessage: Message = {
                role: "model",
                content: "",
            };

            // Add empty bot message first
            setMessages((prev) => [...prev, botMessage]);

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const text = new TextDecoder().decode(value);
                setMessages((prev) => {
                    const newMessages = [...prev];
                    const lastMessage = newMessages[newMessages.length - 1];
                    if (lastMessage.role === "model") {
                        lastMessage.content += text;
                    }
                    return newMessages;
                });
            }

        } catch (error: unknown) {
            console.error("Error:", error);
            const errorMsg = error instanceof Error ? error.message : "Something went wrong. Please try again.";
            setMessages((prev) => [
                ...prev,
                { role: "model", content: `Error: ${errorMsg}` },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className={clsx("flex flex-col h-full mx-auto", compact ? "" : "max-w-5xl md:p-4 lg:p-6 bg-slate-950")}>
            <div className={clsx("flex-1 overflow-y-auto space-y-6 mb-4 pr-2 scroll-smooth", compact ? "p-4" : "")} >
                {messages.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-6 animate-in fade-in duration-700">
                        <div className={clsx("bg-slate-900/50 rounded-full ring-1 ring-white/10 shadow-2xl shadow-blue-500/10", compact ? "p-4" : "p-6")}>
                            <Bot size={compact ? 32 : 64} className="text-blue-400" />
                        </div>
                        <div className="text-center space-y-2">
                            {!compact && <p className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">AI Assistant</p>}
                            <p className="text-sm text-slate-400">Upload an image or start typing to chat.</p>
                        </div>
                    </div>
                )}

                {messages.map((msg, idx) => (
                    <div
                        key={idx}
                        className={clsx(
                            "flex w-full animate-in slide-in-from-bottom-2 duration-300",
                            msg.role === "user" ? "justify-end" : "justify-start"
                        )}
                    >
                        <div
                            className={clsx(
                                "flex max-w-[90%] md:max-w-[80%] rounded-2xl p-4 shadow-lg transition-all",
                                msg.role === "user"
                                    ? "bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-br-none"
                                    : "bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 text-slate-100 rounded-bl-none"
                            )}
                        >
                            <div className="flex flex-col gap-3">
                                {msg.image && (
                                    <div className="relative group">
                                        <img
                                            src={msg.image}
                                            alt="User uploaded"
                                            className="max-w-full rounded-xl max-h-72 object-cover border border-white/10 shadow-md group-hover:scale-[1.01] transition-transform duration-300"
                                        />
                                    </div>
                                )}
                                <div className="whitespace-pre-wrap leading-relaxed tracking-wide text-[15px] md:text-base">
                                    {msg.content || (msg.image ? <span className="italic opacity-70">Analyzed this image.</span> : "")}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {isLoading && (
                    <div className="flex justify-start w-full animate-pulse">
                        <div className="flex items-center gap-3 bg-slate-800/50 p-4 rounded-2xl rounded-bl-none border border-slate-700/30">
                            <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
                            <span className="text-slate-400 text-sm font-medium">AI is thinking...</span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className={clsx("sticky bottom-0 bg-slate-950/95 backdrop-blur-xl border-t border-slate-800/50 shadow-2xl", compact ? "p-2" : "p-3 md:p-4 rounded-t-3xl")}>
                <div className="max-w-4xl mx-auto">
                    {selectedImage && (
                        <div className="relative inline-block mb-3 ml-1 group animate-in zoom-in duration-200">
                            <div className="absolute inset-0 bg-blue-500/20 rounded-xl blur-sm group-hover:bg-blue-500/30 transition-colors"></div>
                            <img
                                src={selectedImage || ""}
                                alt="Preview"
                                className="relative h-24 w-24 object-cover rounded-xl border border-slate-700 shadow-xl"
                            />
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full p-1.5 shadow-lg hover:bg-red-600 transition-transform hover:scale-110 z-10"
                            >
                                <Trash2 size={14} />
                            </button>
                        </div>
                    )}

                    <div className="flex items-end gap-3 bg-slate-900/80 rounded-2xl p-2.5 shadow-inner border border-slate-800 focus-within:border-blue-500/40 focus-within:ring-1 focus-within:ring-blue-500/20 transition-all duration-300">
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            ref={fileInputRef}
                            onChange={handleImageUpload}
                        />
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className="p-3 text-slate-400 hover:text-blue-400 hover:bg-slate-800/50 rounded-xl transition-all duration-200"
                            title="Upload Image"
                        >
                            <ImageIcon size={24} strokeWidth={1.5} />
                        </button>

                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Ask something..."
                            className="flex-1 bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none resize-none py-3.5 px-2 max-h-40 min-h-[50px] text-[15px] md:text-base leading-relaxed"
                            rows={1}
                        />

                        <button
                            onClick={handleSend}
                            disabled={(!input.trim() && !selectedImage) || isLoading}
                            className={clsx(
                                "p-3 rounded-xl transition-all duration-300 active:scale-95",
                                (!input.trim() && !selectedImage) || isLoading
                                    ? "text-slate-600 bg-slate-800 cursor-not-allowed opacity-50"
                                    : "text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:shadow-lg hover:shadow-blue-500/25"
                            )}
                        >
                            {isLoading ? <Loader2 size={24} className="animate-spin" /> : <Send size={24} strokeWidth={2} />}
                        </button>
                    </div>
                    {!compact && <div className="text-center mt-3">
                        <p className="text-[10px] md:text-xs text-slate-600 font-medium tracking-wide">
                            POWERED BY GOOGLE GENERATIVE AI
                        </p>
                    </div>}
                </div>
            </div>
        </div>
    );
}
