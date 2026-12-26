import { RiChat2Fill, RiMessage3Line, RiSparklingFill } from "@remixicon/react";
import TopProduct from "./TopProduct";

export default function Bottom() {
    return (
        <div className="flex gap-3 pb-2.5 pt-1">
            <TopProduct />
            <div className="w-[31%] card px-3 py-3 rounded-md">
                <div className="flex items-center gap-2 mb-6">
                    <svg
                        className="w-5 h-5 text-violet-400"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                    >
                        <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z" />
                        <path d="M19 14l.9 2.6L22.5 17.5l-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9L19 14z" />
                    </svg>
                    <h3 className="text-white text-sm font-semibold">Sales Insights</h3>
                </div>

                <div className="flex items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                        <svg
                            className="w-9 h-9 shrink-0 text-emerald-400"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polyline points="3 17 9 11 13 15 21 7" />
                            <polyline points="14 7 21 7 21 14" />
                        </svg>

                        <p className="text-sm leading-snug text-white">
                            Revenue increased by{" "}
                            <span className="text-emerald-400 font-bold">18.5%</span>
                            <br />
                            <span className="text-gray-300">
                                compared to the previous month, mainly due to Electronics category.
                            </span>
                        </p>
                    </div>

                    <svg className="w-12 h-12 shrink-0" viewBox="0 0 48 48" fill="none">
                        <defs>
                            <linearGradient id="barGrad" x1="0" y1="1" x2="0" y2="0">
                                <stop offset="0%" stopColor="#6d28d9" />
                                <stop offset="100%" stopColor="#a78bfa" />
                            </linearGradient>
                        </defs>

                        <rect x="6" y="34" width="7" height="8" rx="1.5" fill="url(#barGrad)" />
                        <rect x="16" y="28" width="7" height="14" rx="1.5" fill="url(#barGrad)" />
                        <rect x="26" y="22" width="7" height="20" rx="1.5" fill="url(#barGrad)" />
                        <rect x="36" y="16" width="7" height="26" rx="1.5" fill="url(#barGrad)" />

                        <polyline
                            points="6 24 16 16 25 20 42 5"
                            stroke="#a78bfa"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />

                        <polyline
                            points="34 5 42 5 42 13"
                            stroke="#a78bfa"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>
            </div>
            <div className="w-[31%] card px-4 py-3 rounded-lg flex items-center justify-between gap-3 border border-[#26334B]">
                <div>
                    <div className="text-sm font-semibold text-gray-100">
                        Need more insights?
                    </div>

                    <div className="text-xs text-gray-400 mt-1">
                        Ask DataPilot about your business data.
                    </div>

                    <button className="flex items-center gap-2 px-3 py-2 rounded-md bg-[#3B82F6]/10 hover:bg-[#3B82F6]/20 border border-[#3B82F6]/20 text-[#60A5FA] text-xs font-medium mt-3 transition-colors">
                        <RiMessage3Line size={16} />
                        Start AI Chat
                    </button>
                </div>

                <div className="w-14 h-14 shrink-0 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center">
                    <RiSparklingFill size={37} className="text-[#60A5FA]" />
                </div>
            </div>
        </div>
    )
}