"use client";

import { useState, useRef, useEffect } from "react";
import {
    Upload,
    X,
    Loader2,
    Maximize2,
    FileText,
    Layers,
    Cpu,
    MessageSquare,
    CheckCircle2,
    Copy,
    Download,
    Trash2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import ChatInterface from "@/components/chat-interface";

export type AnalysisMode = "detailed" | "ocr" | "technical" | "caption";

interface AnalysisResult {
    mode: string;
    confidence: number;
    objects: string[];
    details: string;
}

export default function DashboardView() {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisMode, setAnalysisMode] = useState<AnalysisMode>("detailed");
    const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const resultsEndRef = useRef<HTMLDivElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        const file = e.dataTransfer.files?.[0];
        if (file) {
            validateAndSetFile(file);
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            validateAndSetFile(file);
        }
    };

    const validateAndSetFile = (file: File) => {
        setError(null);
        if (!file.type.startsWith("image/")) {
            setError("Invalid file type. Please upload an image (JPG, PNG, WEBP).");
            return;
        }
        if (file.size > 10 * 1024 * 1024) { // 10MB
            setError("File size exceeds 10MB limit.");
            return;
        }

        setSelectedFile(file);
        const reader = new FileReader();
        reader.onload = (e) => {
            setSelectedImage(e.target?.result as string);
            setAnalysisResult(null); // Clear previous results on new image
        };
        reader.readAsDataURL(file);
    };

    const handleAnalyze = async (fileToAnalyze: File = selectedFile!, modeToUse: AnalysisMode = analysisMode) => {
        if (!fileToAnalyze || isAnalyzing) return;

        setIsAnalyzing(true);
        setError(null);

        const formData = new FormData();
        formData.append("file", fileToAnalyze);
        formData.append("mode", modeToUse);

        try {
            const response = await fetch("/api/analyze", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "Failed to analyze image");
            }

            const data = await response.json();
            setAnalysisResult(data);

            setTimeout(() => {
                resultsEndRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 100);

        } catch (err: unknown) {
            console.error("Analysis Error:", err);
            const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred during analysis.";
            setError(errorMessage);
        } finally {
            setIsAnalyzing(false);
        }
    };

    // Auto trigger analysis on mode change if file exists
    useEffect(() => {
        if (selectedFile) {
            // Check if result matches current mode, if not, re-analyze
            if (!analysisResult || analysisResult.mode !== analysisMode) {
                handleAnalyze(selectedFile, analysisMode);
            }
        }
    }, [analysisMode, selectedFile]);

    const copyToClipboard = () => {
        if (analysisResult) {
            navigator.clipboard.writeText(JSON.stringify(analysisResult, null, 2));
        }
    };

    const downloadJson = () => {
        if (analysisResult) {
            const blob = new Blob([JSON.stringify(analysisResult, null, 2)], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `visiochat_${analysisMode}_${Date.now()}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }
    };

    const clearResults = () => {
        setAnalysisResult(null);
        setSelectedImage(null);
        setSelectedFile(null);
        setError(null);
    };

    const modes: { id: AnalysisMode; label: string; icon: React.ElementType }[] = [
        { id: "detailed", label: "Detailed Analysis", icon: Layers },
        { id: "ocr", label: "Text Extraction (OCR)", icon: FileText },
        { id: "technical", label: "Technical Breakdown", icon: Cpu },
        { id: "caption", label: "Caption Generator", icon: MessageSquare },
    ];

    return (
        <div className="max-w-[1600px] mx-auto space-y-4 h-[calc(100vh-100px)] flex flex-col">
            {/* Header */}
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 flex-none">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-100">Dashboard</h1>
                    <p className="text-slate-400 mt-1">Upload an image. Choose a mode. Understand everything.</p>
                </div>

                <div className="flex items-center bg-slate-900/50 p-1 rounded-xl border border-slate-800 overflow-x-auto shadow-inner">
                    {modes.map((mode) => (
                        <button
                            key={mode.id}
                            onClick={() => setAnalysisMode(mode.id)}
                            className={clsx(
                                "px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap",
                                analysisMode === mode.id
                                    ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/20"
                                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                            )}
                        >
                            <mode.icon size={16} />
                            <span className="hidden sm:inline">{mode.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-4 rounded-xl flex items-center gap-3 animate-in fade-in flex-none">
                    <X size={20} />
                    <span className="font-medium">{error}</span>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">
                {/* Left Col: Main Content (67-70% width) */}
                <div className="lg:col-span-8 flex flex-col gap-6 h-full min-h-0">
                    
                    {/* Draggable Upload & Preview - Reduced Height */}
                    <div
                        className={clsx(
                            "relative rounded-3xl border-2 border-dashed transition-all duration-300 overflow-hidden flex flex-col items-center justify-center p-4",
                            selectedImage
                                ? "border-slate-800 bg-slate-900/20 h-48 lg:h-56 flex-none"
                                : "border-slate-700/50 bg-slate-900/50 hover:border-blue-500/50 hover:bg-slate-800/50 cursor-pointer group flex-1 min-h-[250px]"
                        )}
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                        onClick={() => !selectedImage && fileInputRef.current?.click()}
                    >
                        <AnimatePresence mode="wait">
                            {selectedImage ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="relative w-full h-full flex items-center justify-center group"
                                >
                                    <img
                                        src={selectedImage}
                                        alt="Target"
                                        className="max-w-full max-h-full object-contain rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.5)]"
                                    />
                                    {isAnalyzing && (
                                        <div className="absolute inset-0 z-10 pointer-events-none rounded-xl overflow-hidden">
                                            <div className="absolute top-0 left-0 w-full h-[3px] bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,1)] animate-[scan_2s_ease-in-out_infinite]" />
                                            <div className="absolute inset-0 bg-blue-500/10 backdrop-blur-[2px]" />
                                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-950/80 backdrop-blur-md px-6 py-3 rounded-full border border-blue-500/40 flex items-center gap-3 text-blue-400 text-sm font-semibold shadow-2xl">
                                                <Loader2 size={18} className="animate-spin" />
                                                Processing {analysisMode}...
                                            </div>
                                        </div>
                                    )}
                                    <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                                        <button className="p-2 bg-slate-900/80 backdrop-blur-md rounded-lg text-white hover:bg-blue-600 transition-colors">
                                            <Maximize2 size={16} />
                                        </button>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                clearResults();
                                            }}
                                            className="p-2 bg-slate-900/80 backdrop-blur-md rounded-lg text-white hover:bg-red-500 transition-colors"
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-center space-y-4"
                                >
                                    <div className="w-20 h-20 rounded-full bg-slate-800/80 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 border border-slate-700 group-hover:border-blue-500/50 shadow-inner">
                                        <Upload className="w-8 h-8 text-slate-400 group-hover:text-blue-400 transition-colors" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-200">Drag & Drop or Click to Upload</h3>
                                        <p className="text-slate-400 mt-2 text-sm">Valid formats: JPG, PNG, WEBP (Max: 10MB).</p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/jpeg, image/png, image/webp"
                            onChange={handleFileSelect}
                        />
                    </div>

                    {/* Results Panel - Scrollable, Large, Beautifully Formatted */}
                    <AnimatePresence>
                        {(analysisResult || isAnalyzing) && selectedImage && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, height: 0 }}
                                className="bg-slate-900/40 border border-slate-800/80 rounded-3xl p-6 flex-1 min-h-0 flex flex-col shadow-xl"
                                ref={resultsEndRef}
                            >
                                <div className="flex items-center justify-between mb-6 flex-none">
                                    <h3 className="font-semibold text-slate-100 flex items-center gap-2 text-xl">
                                        <CheckCircle2 className="w-6 h-6 text-green-400" />
                                        Analysis Report
                                    </h3>
                                    <div className="flex gap-2">
                                        <button onClick={copyToClipboard} className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white transition-colors border border-transparent hover:border-slate-700" title="Copy Raw JSON">
                                            <Copy size={18} />
                                        </button>
                                        <button onClick={downloadJson} className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white transition-colors border border-transparent hover:border-slate-700" title="Download Report">
                                            <Download size={18} />
                                        </button>
                                        <button onClick={clearResults} className="p-2 hover:bg-red-500/10 rounded-xl text-slate-400 hover:text-red-400 transition-colors border border-transparent hover:border-red-500/30" title="Clear Results">
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>

                                <div className="overflow-y-auto pr-2 custom-scrollbar flex-1 space-y-6">
                                    {isAnalyzing && !analysisResult ? (
                                        <div className="flex flex-col items-center justify-center h-full space-y-4">
                                            <Loader2 size={40} className="animate-spin text-blue-500" />
                                            <p className="text-slate-400 text-lg">Extracting insights with Gemini AI...</p>
                                        </div>
                                    ) : analysisResult ? (
                                        <>
                                            {/* Dynamic Structured View */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {/* Mode Status */}
                                                <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800/60 shadow-inner">
                                                    <div className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-2">Analysis Mode</div>
                                                    <div className="text-xl font-bold text-blue-400 capitalize flex items-center gap-2">
                                                        <Cpu size={20} />
                                                        {analysisResult.mode || analysisMode}
                                                    </div>
                                                </div>

                                                {/* Confidence Progress Bar */}
                                                <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800/60 shadow-inner">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <div className="text-xs text-slate-500 uppercase font-bold tracking-wider">Confidence Score</div>
                                                        <div className="text-sm font-bold text-green-400">{((analysisResult.confidence || 0.95) * 100).toFixed(1)}%</div>
                                                    </div>
                                                    <div className="w-full bg-slate-800 rounded-full h-3 mt-4 overflow-hidden relative">
                                                        <motion.div 
                                                            initial={{ width: 0 }} 
                                                            animate={{ width: `${(analysisResult.confidence || 0.95) * 100}%` }} 
                                                            transition={{ duration: 1, ease: "easeOut" }}
                                                            className="bg-gradient-to-r from-green-500 to-emerald-400 h-full rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" 
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Objects / Keywords */}
                                            {analysisResult.objects && analysisResult.objects.length > 0 && (
                                                <div className="space-y-3">
                                                    <h4 className="text-sm text-slate-400 uppercase font-bold tracking-wider">Detected Elements</h4>
                                                    <div className="flex flex-wrap gap-2">
                                                        {analysisResult.objects.map((obj, i) => (
                                                            <span key={i} className="px-3 py-1.5 bg-slate-800/80 border border-slate-700/50 text-slate-200 rounded-lg text-sm font-medium shadow-sm">
                                                                {obj}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Detailed Explanation */}
                                            {analysisResult.details && (
                                                <div className="space-y-3">
                                                    <h4 className="text-sm text-slate-400 uppercase font-bold tracking-wider">Explanation</h4>
                                                    <div className="bg-slate-950/40 p-5 rounded-2xl border border-slate-800/40 text-slate-300 leading-relaxed text-base whitespace-pre-wrap shadow-inner">
                                                        {analysisResult.details}
                                                    </div>
                                                </div>
                                            )}
                                        </>
                                    ) : null}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Right Col: AI Chat Assistant (30-33% width) */}
                <div className="lg:col-span-4 h-full bg-slate-900/30 border border-slate-800/50 rounded-3xl overflow-hidden shadow-2xl flex flex-col min-h-[500px]">
                    <div className="p-4 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md flex items-center justify-between flex-none">
                        <span className="font-bold text-slate-200 flex items-center gap-2">
                            <MessageSquare size={18} className="text-violet-400" />
                            AI Assistant
                        </span>
                        <span className="text-xs font-bold text-violet-400 bg-violet-500/10 border border-violet-500/20 px-2.5 py-1 rounded-full">PRO</span>
                    </div>
                    {/* Chat Interface Container */}
                    <div className="flex-1 min-h-0 relative">
                        <ChatInterface compact={true} />
                    </div>
                </div>

            </div>
        </div>
    );
}
