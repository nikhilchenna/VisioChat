import Link from "next/link";
import { CheckCircle2, Zap, ArrowRight, X } from "lucide-react";

export default function PricingPage() {
    return (
        <div className="min-h-screen bg-[#020617] py-20 px-4">
            <div className="max-w-7xl mx-auto space-y-16">
                
                <div className="text-center space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">Simple, Transparent Pricing</h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">Choose the plan that fits your needs. Upgrade anytime.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* Free Plan */}
                    <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 flex flex-col justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-2">Free</h3>
                            <p className="text-slate-400 mb-6">Perfect for trying out VisioChat.</p>
                            <div className="text-4xl font-bold text-white mb-8">$0 <span className="text-lg text-slate-500 font-normal">/mo</span></div>
                            
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-slate-300">
                                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                                    <span>10 analyses per month</span>
                                </li>
                                <li className="flex items-center gap-3 text-slate-300">
                                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                                    <span>Basic AI Chat Assistant</span>
                                </li>
                                <li className="flex items-center gap-3 text-slate-500 opacity-50">
                                    <X className="w-5 h-5" />
                                    <span>Detailed OCR & Technical Modes</span>
                                </li>
                                <li className="flex items-center gap-3 text-slate-500 opacity-50">
                                    <X className="w-5 h-5" />
                                    <span>Save & Bookmark Results</span>
                                </li>
                            </ul>
                        </div>
                        <Link href="/signup" className="w-full py-4 px-6 rounded-xl bg-slate-800 text-white font-semibold flex items-center justify-center hover:bg-slate-700 transition-colors">
                            Get Started
                        </Link>
                    </div>

                    {/* Pro Plan */}
                    <div className="bg-gradient-to-b from-blue-900/20 to-slate-900/50 backdrop-blur-xl border-2 border-blue-500/50 rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden shadow-[0_0_50px_rgba(59,130,246,0.15)]">
                        <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-bl-xl flex items-center gap-1">
                            <Zap className="w-3 h-3" fill="currentColor" />
                            Most Popular
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-2">Pro</h3>
                            <p className="text-slate-400 mb-6">For professionals and heavy users.</p>
                            <div className="text-4xl font-bold text-white mb-8">$19 <span className="text-lg text-slate-500 font-normal">/mo</span></div>
                            
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-slate-100 font-medium">
                                    <CheckCircle2 className="w-5 h-5 text-blue-400" />
                                    <span>Unlimited image analyses</span>
                                </li>
                                <li className="flex items-center gap-3 text-slate-100 font-medium">
                                    <CheckCircle2 className="w-5 h-5 text-blue-400" />
                                    <span>All Premium Modes (OCR, Technical)</span>
                                </li>
                                <li className="flex items-center gap-3 text-slate-100 font-medium">
                                    <CheckCircle2 className="w-5 h-5 text-blue-400" />
                                    <span>Priority AI Chat Response</span>
                                </li>
                                <li className="flex items-center gap-3 text-slate-100 font-medium">
                                    <CheckCircle2 className="w-5 h-5 text-blue-400" />
                                    <span>Save unlimited results history</span>
                                </li>
                            </ul>
                        </div>
                        <button className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all hover:scale-[1.02]">
                            Upgrade to Pro
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div className="text-center">
                    <Link href="/" className="text-slate-400 hover:text-white transition-colors">
                        ← Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
