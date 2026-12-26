import { RiArrowRightLongLine } from "@remixicon/react";

export default function AiInsightHeader() {
    return (
        <div className="card rounded-md px-3 py-2 flex items-center justify-between">
            <div className="">
                <div className="flex items-center gap-3">
                    <div className="text-xl font-semibold">AI Bsuiness Analyst</div>
                    <button className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-500 text-xs ">Powered By AI</button>
                </div>
                <div className="text-[12px] text-gray-400 ">
                    Get intelligent insights, discover, hidden trends and make data-driven decisions.
                </div>
            </div>
            <button className="group flex items-center gap-3 text-sm font-medium px-3.5 py-1.5 rounded-md bg-blue-600/15 text-blue-400 border border-blue-500/30 hover:bg-blue-600/25 hover:border-blue-500/50 hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 active:scale-[0.98] transition-all duration-200">
                Ask DataPilot
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                    <RiArrowRightLongLine />
                </span>
            </button>
        </div>
    )
}