import { Image as ImageIcon } from "lucide-react";

export default function ComparePage() {
    return (
        <div className="max-w-[1600px] mx-auto space-y-6 h-[calc(100vh-140px)] flex flex-col">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 flex-none">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-100 flex items-center gap-2">
                        <ImageIcon className="text-violet-500" />
                        Compare Images
                    </h1>
                    <p className="text-slate-400 mt-1">Side-by-side technical and visual comparison.</p>
                </div>
            </div>
            
            <div className="flex-1 bg-slate-900/30 border border-slate-800/50 rounded-3xl overflow-hidden shadow-2xl flex flex-col items-center justify-center p-8 text-center min-h-[500px]">
                <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center border border-slate-700/50 mb-4 shadow-[0_0_15px_rgba(139,92,246,0.2)]">
                    <ImageIcon className="text-slate-400 w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-slate-200 mb-2">Comparison feature coming soon</h3>
                <p className="text-slate-400 max-w-sm">
                    We are working hard to bring you advanced side-by-side analysis capabilities. Stay tuned for updates!
                </p>
            </div>
        </div>
    );
}
