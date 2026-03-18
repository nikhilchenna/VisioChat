import { History } from "lucide-react";

export default function HistoryPage() {
    return (
        <div className="max-w-[1600px] mx-auto space-y-6 h-[calc(100vh-140px)] flex flex-col">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 flex-none">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-100 flex items-center gap-2">
                        <History className="text-blue-500" />
                        Analysis History
                    </h1>
                    <p className="text-slate-400 mt-1">View your past image analyses and text extractions.</p>
                </div>
            </div>
            
            <div className="flex-1 bg-slate-900/30 border border-slate-800/50 rounded-3xl overflow-hidden shadow-2xl flex flex-col items-center justify-center p-8 text-center min-h-[500px]">
                <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center border border-slate-700/50 mb-4 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                    <History className="text-slate-400 w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-slate-200 mb-2">No history yet</h3>
                <p className="text-slate-400 max-w-sm">
                    Upload an image in the New Analysis tab to see your history appear here. Data will be saved securely to your account.
                </p>
            </div>
        </div>
    );
}
