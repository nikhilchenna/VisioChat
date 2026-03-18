"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
    LayoutDashboard,
    PlusSquare,
    Image as ImageIcon,
    History,
    Bookmark,
    Settings,
    LogOut,
    Search,
    Bell,
    User,
    Menu,
    X,
    Eye,
    Crown,
    Loader2
} from "lucide-react";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";

export default function DashboardShell({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const pathname = usePathname();
    const { data: session, status } = useSession();
    const router = useRouter();

    const handleSignOut = async () => {
        await signOut({ redirect: false });
        router.push("/");
    };

    const navItems = [
        { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
        { icon: PlusSquare, label: "New Analysis", href: "/dashboard/new" },
        { icon: ImageIcon, label: "Compare Images", href: "/dashboard/compare" },
        { icon: History, label: "History", href: "/dashboard/history" },
        { icon: Bookmark, label: "Saved Results", href: "/dashboard/saved" },
    ];

    if (status === "loading") {
      return (
        <div className="flex items-center justify-center h-screen bg-[#020617]">
          <Loader2 className="w-10 h-10 animate-spin text-blue-500" />
        </div>
      );
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const userPlan = (session?.user as any)?.plan || "free";
    const userName = session?.user?.name || "User";
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const userCredits = (session?.user as any)?.credits ?? 0;

    return (
        <div className="flex h-screen bg-[#020617] text-slate-100 overflow-hidden font-sans">
            {/* Sidebar */}
            <AnimatePresence mode="wait">
                {(isSidebarOpen || window.innerWidth >= 768) && (
                    <motion.aside
                        initial={{ x: -250, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -250, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className={clsx(
                            "fixed md:relative z-40 h-full w-64 bg-[#0f172a]/95 backdrop-blur-xl border-r border-slate-800 flex flex-col",
                            !isSidebarOpen && "hidden md:flex"
                        )}
                    >
                        <div className="h-16 flex items-center px-6 border-b border-slate-800">
                            <Link href="/dashboard" className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                                    <Eye className="text-white w-5 h-5" />
                                </div>
                                <span className="text-lg font-bold tracking-tight">VisioChat</span>
                            </Link>
                            <button
                                onClick={() => setIsSidebarOpen(false)}
                                className="md:hidden ml-auto p-1 text-slate-400 hover:text-white"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
                            {navItems.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={clsx(
                                            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group",
                                            isActive
                                                ? "bg-blue-600/10 text-blue-400"
                                                : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
                                        )}
                                    >
                                        <item.icon size={18} className={clsx(isActive ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300")} />
                                        {item.label}
                                        {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />}
                                    </Link>
                                );
                            })}
                        </div>
                        
                        {/* Plan Banner */}
                        <div className="px-4 pb-4">
                            <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/50 rounded-xl p-4 shadow-xl">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-bold text-slate-200 uppercase">{userPlan === 'pro' ? 'Pro Plan' : 'Free Plan'}</span>
                                    {userPlan === 'pro' && <Crown size={16} className="text-yellow-400" />}
                                </div>
                                {userPlan === 'free' && (
                                    <>
                                        <div className="flex justify-between text-xs text-slate-400 mb-2">
                                            <span>Credits</span>
                                            <span>{userCredits} left</span>
                                        </div>
                                        <div className="w-full bg-slate-800 rounded-full h-1.5 mb-3">
                                            <div className="bg-blue-500 h-full rounded-full" style={{ width: `${Math.min((userCredits/10)*100, 100)}%` }}></div>
                                        </div>
                                        <Link href="/pricing" className="block text-center text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white rounded-lg py-1.5 transition-colors">
                                            Upgrade
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="p-3 border-t border-slate-800">
                            <Link
                                href="/dashboard/settings"
                                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 transition-all mb-1"
                            >
                                <Settings size={18} className="text-slate-500" />
                                Settings
                            </Link>
                            <button
                                onClick={handleSignOut}
                                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400/80 hover:text-red-400 hover:bg-red-500/10 transition-all"
                            >
                                <LogOut size={18} />
                                Logout
                            </button>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <div className="flex-1 flex flex-col h-full min-w-0">
                {/* Top Navbar */}
                <header className="h-16 bg-[#020617]/80 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-4 md:px-6 sticky top-0 z-30">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="p-2 -ml-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg md:hidden"
                        >
                            <Menu size={20} />
                        </button>
                        <div className="hidden md:flex items-center relative gap-2">
                            <Search className="absolute left-3 text-slate-500 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search past analyses..."
                                className="bg-slate-900 border border-slate-700/50 text-slate-200 text-sm rounded-full pl-10 pr-4 py-1.5 w-64 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-3 md:gap-4">
                        <button className="relative p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-[#020617]"></span>
                        </button>
                        <div className="h-6 w-px bg-slate-800 hidden md:block"></div>
                        <div className="flex items-center gap-3 md:pl-2">
                            <div className="text-right hidden md:block">
                                <div className="text-sm font-medium text-slate-200">{userName}</div>
                                <div className="text-xs text-blue-400 capitalize font-medium">{userPlan} Plan</div>
                            </div>
                            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-400 p-[2px] ring-2 ring-slate-800 cursor-pointer hover:ring-blue-500 transition-all">
                                <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
                                    <User className="w-5 h-5 text-slate-300" />
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-4 md:p-6 scroll-smooth">
                    {children}
                </main>
            </div>
        </div>
    );
}
