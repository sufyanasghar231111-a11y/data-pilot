import { RiCheckFill, RiHistoryLine, RiLightbulbFill } from "@remixicon/react";

export default function RecentActivity() {
    return (
        <div className="w-[40%] card px-3 py-2 rounded-md">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <RiHistoryLine size={20} className="text-blue-500" />
                    <h1 className="text-sm font-semibold">Quick Insights</h1>
                </div>
            </div>
            <div className="flex items-center gap-3 pt-3">
                <div className="w-7 h-7 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center">
                    <RiCheckFill size={20} />
                </div>
                <div>
                    <h1 className="text-sm ">Report generated: Monthly Sales Report</h1>
                    <h1 className="flex items-center gap-2 text-xs text-gray-400">Nov 30, 2026 <span className="border-2 rounded-full bg-gray-500"></span> 2:00 PM</h1>
                </div>
            </div>
            <div className="flex items-center gap-3 pt-3">
                <div className="w-7 h-7 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center">
                    <RiCheckFill size={20} />
                </div>
                <div>
                    <h1 className="text-sm ">Report generated: Monthly Sales Report</h1>
                    <h1 className="flex items-center gap-2 text-xs text-gray-400">Nov 30, 2026 <span className="border-2 rounded-full bg-gray-500"></span> 2:00 PM</h1>
                </div>
            </div>
        </div>
    )
}