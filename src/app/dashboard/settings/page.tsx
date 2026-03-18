import { Settings } from "lucide-react";

export default function SettingsPage() {
    return (
        <div className="max-w-[1600px] mx-auto space-y-6 h-[calc(100vh-140px)] flex flex-col">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 flex-none">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-100 flex items-center gap-2">
                        <Settings className="text-slate-500" />
                        Settings
                    </h1>
                    <p className="text-slate-400 mt-1">Manage your account, preferences, and subscription.</p>
                </div>
            </div>
            
            <div className="flex-1 bg-slate-900/30 border border-slate-800/50 rounded-3xl shadow-2xl p-6 md:p-10">
                <div className="max-w-2xl space-y-8">
                    {/* Profile Section */}
                    <div>
                        <h3 className="text-lg font-semibold text-slate-200 border-b border-slate-800 pb-2 mb-4">Profile</h3>
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <label className="text-sm text-slate-400 mt-2">Name</label>
                                <input type="text" className="md:col-span-2 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-blue-500" defaultValue="Alex Chen" />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <label className="text-sm text-slate-400 mt-2">Email</label>
                                <input type="email" className="md:col-span-2 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-blue-500" defaultValue="alex@example.com" disabled />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
