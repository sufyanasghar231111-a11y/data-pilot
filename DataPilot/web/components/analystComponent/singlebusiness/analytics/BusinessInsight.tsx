import { RiBarChart2Fill, RiLightbulbFill, RiLineChartFill, RiStarFill } from "@remixicon/react";

export default function BusinessInsight() {
    return (
        <div className="w-[40%] card rounded-md px-3 py-2">
            <div className="flex items-center gap-2 text-sm font-semibold">
                <RiLightbulbFill size={19} className="text-amber-400" />
                <h1>Business Insights</h1>
            </div>
            <div className="flex flex-col gap-1 pt-3">
                <div className="flex items-center gap-3 bg-[#192641] px-3 py-2 w-full rounded-md">
                    <div className="w-10 h-10 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center">
                        <RiLineChartFill size={21} />
                    </div>
                    <div className="">
                        <h1 className="text-xs ">Revenue is up 12.4% compared with previous periods.</h1>
                        <h1 className="text-[10px] text-gray-400">Your business is growing steadily.</h1>
                    </div>
                </div>
                <div className="flex items-center gap-3 bg-[#192641] px-3 py-2 w-full rounded-md">
                    <div className="w-10 h-10 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center">
                        <RiStarFill size={21} />
                    </div>
                    <div className="">
                        <h1 className="text-xs ">Revenue is up 12.4% compared with previous periods.</h1>
                        <h1 className="text-[10px] text-gray-400">Your business is growing steadily.</h1>
                    </div>
                </div>
                <div className="flex items-center gap-3 bg-[#192641] px-3 py-2 w-full rounded-md">
                    <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center">
                        <RiBarChart2Fill size={21} />
                    </div>
                    <div className="">
                        <h1 className="text-xs ">Revenue is up 12.4% compared with previous periods.</h1>
                        <h1 className="text-[10px] text-gray-400">Your business is growing steadily.</h1>
                    </div>
                </div>
            </div>
        </div>
    )
}