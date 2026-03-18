
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Zap, Eye, Code, Search, Layers, FileText, Image as ImageIcon, MessageSquare, Mic, Download, Cpu, ShieldCheck } from "lucide-react";

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-[#020617] text-slate-100 overflow-x-hidden selection:bg-blue-500/30">

            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 bg-[#020617]/80 backdrop-blur-md border-b border-white/5">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                            <Eye className="text-white w-5 h-5" />
                        </div>
                        <span className="text-xl font-bold tracking-tight">VisioChat</span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
                        <Link href="#features" className="hover:text-blue-400 transition-colors">Features</Link>
                        <Link href="#how-it-works" className="hover:text-blue-400 transition-colors">How it Works</Link>
                        <Link href="#pricing" className="hover:text-blue-400 transition-colors">Pricing</Link>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href="/dashboard" className="hidden md:block text-sm font-medium text-slate-300 hover:text-white transition-colors">Sign In</Link>
                        <Link href="/dashboard" className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all shadow-[0_0_20px_-5px_rgba(37,99,235,0.5)] hover:shadow-[0_0_25px_-5px_rgba(37,99,235,0.6)]">
                            Get Started
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '4s' }} />
                    <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] mix-blend-screen" />
                </div>

                <div className="max-w-7xl mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-flex items-center px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-medium mb-8">
                            <span className="relative flex h-2 w-2 mr-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            v2.0 is now live
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
                            See Beyond the Image.
                        </h1>
                        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                            Upload. Analyze. Understand. <br />
                            Unlock actionable insights from your visuals with enterprise-grade AI intelligence.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium hover:from-blue-500 hover:to-indigo-500 transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 group">
                                Try VisioChat Free
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link href="#demo" className="w-full sm:w-auto px-8 py-4 rounded-full bg-slate-800/50 text-white font-medium border border-slate-700/50 hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                                <Zap className="w-4 h-4 text-yellow-400" />
                                Watch Demo
                            </Link>
                        </div>
                    </motion.div>

                    {/* Floting Hero Image / UI Mockup */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="mt-20 relative mx-auto max-w-5xl rounded-2xl border border-slate-800 bg-slate-900/50 shadow-2xl overflow-hidden backdrop-blur-sm"
                    >
                        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none" />
                        <div className="p-4 border-b border-slate-800 flex items-center gap-4 bg-slate-900/80">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                                <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                            </div>
                            <div className="flex-1 text-center text-xs font-mono text-slate-500">dashboard.visiochat.ai</div>
                        </div>
                        <div className="aspect-[16/9] bg-slate-950 flex items-center justify-center text-slate-800 text-9xl">
                            {/* Placeholder for dashboard preview - could be an image or coded layout */}
                            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/50">
                                <div className="grid grid-cols-2 gap-8 p-12 w-full h-full opacity-50">
                                    <div className="border border-slate-800 rounded-xl bg-slate-900/50 animate-pulse"></div>
                                    <div className="flex flex-col gap-4">
                                        <div className="h-1/3 border border-slate-800 rounded-xl bg-slate-900/50 animate-pulse delay-100"></div>
                                        <div className="h-2/3 border border-slate-800 rounded-xl bg-slate-900/50 animate-pulse delay-200"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Partners / Trusted By */}
            <section className="py-10 border-y border-white/5 bg-slate-900/20">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <p className="text-sm font-semibold text-slate-500 mb-8 uppercase tracking-widest">Trusted by teams at</p>
                    <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        {['Acme Corp', 'Global Dynamics', 'Nebula', 'Vertex', 'Sisyphus'].map((brand) => (
                            <span key={brand} className="text-xl font-bold font-mono text-slate-300">{brand}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section id="features" className="py-24 px-6 relative">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Enterprise-grade Analysis</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">Every pixel tells a story. We help you read it.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: Search, title: "Smart Analysis", desc: "Identify objects, scenes, and context instantly." },
                            { icon: FileText, title: "OCR Extraction", desc: "Convert images to editable text with 99% accuracy." },
                            { icon: Layers, title: "Structured Data", desc: "Get JSON outputs for easy API integration." },
                            { icon: Cpu, title: "Technical Details", desc: "Metadata, color palettes, and quality assessment." },
                            { icon: Eye, title: "Comparison", desc: "Side-by-side analysis of two images." },
                            { icon: MessageSquare, title: "Captioning", desc: "AI-generated captions for accessibility and SEO." },
                            { icon: Mic, title: "Voice & Audio", desc: "Hear your image descriptions with natural TTS." },
                            { icon: Download, title: "Export Options", desc: "Download reports in PDF, JSON, or Markdown." }
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="group p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-800/60 transition-all duration-300 backdrop-blur-sm"
                            >
                                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                                    <feature.icon className="w-6 h-6 text-blue-400" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2 text-slate-200">{feature.title}</h3>
                                <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Use Cases */}
            <section className="py-24 px-6 bg-slate-900/20 border-t border-white/5">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">Built for every workflow.</h2>
                            <p className="text-lg text-slate-400 mb-8">
                                Whether you are researching data sets, managing e-commerce inventory, or optimizing content accessibility, VisioChat adapts to your needs.
                            </p>
                            <div className="space-y-4">
                                {[
                                    "E-commerce: Auto-tag products and generate SEO descriptions.",
                                    "Researchers: Extract data from charts and graphs.",
                                    "Developers: Get structured JSON for your apps.",
                                    "Creators: Generate alt text and social captions."
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                                        <span className="text-slate-300">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur-[100px] opacity-20" />
                            <div className="relative grid grid-cols-2 gap-4">
                                <div className="space-y-4 translate-y-8">
                                    <div className="h-48 rounded-2xl bg-slate-800/80 border border-slate-700/50 p-6 shadow-xl backdrop-blur-md flex flex-col justify-end">
                                        <span className="text-blue-400 font-mono text-xs mb-2">OUTPUT_FORMAT: JSON</span>
                                        <div className="h-2 w-2/3 bg-slate-700 rounded-full mb-2"></div>
                                        <div className="h-2 w-1/2 bg-slate-700 rounded-full"></div>
                                    </div>
                                    <div className="h-40 rounded-2xl bg-slate-800/80 border border-slate-700/50 p-6 shadow-xl backdrop-blur-md"></div>
                                </div>
                                <div className="space-y-4">
                                    <div className="h-40 rounded-2xl bg-slate-800/80 border border-slate-700/50 p-6 shadow-xl backdrop-blur-md"></div>
                                    <div className="h-48 rounded-2xl bg-slate-800/80 border border-slate-700/50 p-6 shadow-xl backdrop-blur-md flex flex-col justify-end">
                                        <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center mb-3">
                                            <ShieldCheck className="w-5 h-5 text-blue-400" />
                                        </div>
                                        <span className="text-sm font-medium text-slate-300">Enterprise Secure</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section id="pricing" className="py-24 px-6 relative">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, transparent pricing</h2>
                        <p className="text-slate-400">Start for free, scale when you need to.</p>
                    </div>

                    <div className="grid md:grid-cols-2 max-w-4xl mx-auto gap-8">
                        {/* Free Plan */}
                        <div className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800/50 hover:border-slate-700/50 transition-all">
                            <h3 className="text-lg font-medium text-slate-400 mb-2">Starter</h3>
                            <div className="text-4xl font-bold mb-6">$0</div>
                            <ul className="space-y-4 mb-8">
                                {['50 Analyses / month', 'Basic Object Detection', 'Standard Processing Speed', 'Community Support'].map((feat) => (
                                    <li key={feat} className="flex items-center gap-3 text-sm text-slate-300">
                                        <Check className="w-4 h-4 text-slate-500" /> {feat}
                                    </li>
                                ))}
                            </ul>
                            <Link href="/dashboard" className="block w-full py-3 rounded-xl bg-slate-800 text-white font-medium text-center hover:bg-slate-700 transition-colors">
                                Start for Free
                            </Link>
                        </div>

                        {/* Pro Plan */}
                        <div className="relative p-8 rounded-3xl bg-slate-900/80 border border-blue-500/30 shadow-2xl shadow-blue-900/20">
                            <div className="absolute top-0 right-0 -mt-3 -mr-3 px-3 py-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">Most Popular</div>
                            <h3 className="text-lg font-medium text-blue-400 mb-2">Pro</h3>
                            <div className="text-4xl font-bold mb-6">$29<span className="text-lg text-slate-500 font-normal">/mo</span></div>
                            <ul className="space-y-4 mb-8">
                                {['Unlimited Analyses', 'Advanced OCR & Data Parsing', 'Priority Processing', 'API Access', 'Export to PDF/JSON'].map((feat) => (
                                    <li key={feat} className="flex items-center gap-3 text-sm text-slate-200">
                                        <Check className="w-4 h-4 text-blue-400" /> {feat}
                                    </li>
                                ))}
                            </ul>
                            <Link href="/dashboard" className="block w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium text-center hover:from-blue-500 hover:to-indigo-500 transition-all shadow-lg shadow-blue-500/25">
                                Upgrade to Pro
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6">
                <div className="max-w-5xl mx-auto rounded-[2.5rem] bg-gradient-to-br from-blue-900/50 to-slate-900 border border-blue-500/20 p-12 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to see the unseen?</h2>
                        <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">Join thousands of developers and creators using VisioChat to power their workflows.</p>
                        <Link href="/dashboard" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-slate-950 font-bold hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 duration-200">
                            Launch VisioChat <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t border-white/5 text-center md:text-left px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-md bg-slate-800 flex items-center justify-center">
                            <Eye className="w-3 h-3 text-slate-400" />
                        </div>
                        <span className="text-slate-400 font-semibold">VisioChat Inc.</span>
                    </div>
                    <div className="text-sm text-slate-600">
                        © {new Date().getFullYear()} VisioChat. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
}
