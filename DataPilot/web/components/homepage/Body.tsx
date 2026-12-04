import { RiArrowRightLongLine } from "@remixicon/react";
import DashboardPreview from "./DashBoardPreview";

export default function Body() {
    return (
        <div className="px-14 pb-7 pt-35 bg-[#0B1224] flex  justify-between max-sm:flex-col max-sm:justify-center">
            <div className="w-[50%] max-sm:w-full">
                <button className="flex items-center gap-3 text-xs text-gray-400 rounded-full px-3 py-1 bg-blue-500/10"><span className="w-2 h-2 rounded-full bg-[#6F98F3]"></span>Business Intelligence for Modern Businesses</button>
                <div className="text-5xl font-semibold pt-4">
                    Turn Your Business Data <br /> Into <span className="text-[#5577EF]">Powerful Insights</span>
                </div>
                <div className="text-[#9199AD] text-sm pt-3 ">Upload, analyze and visualize your sales data with DataPilot. <br /> Make Smarter decisions, grow faster</div>
                <div className="flex items-center gap-3 pt-5">
                    <button className="flex items-center gap-2 text-xs  px-5 py-3 rounded-full bg-[#4840E6] group">
                        <h1>Get Started Free</h1>
                        <RiArrowRightLongLine size={18} className=" transition-all duration-300 group-hover:translate-x-1.5" />
                    </button>
                    <button className="flex items-center gap-2 text-xs  px-5 py-3 rounded-full border border-gray-400">
                        Explore Features
                    </button>
                </div>
                <div className="flex items-center gap-3 pt-5 px-3">
                    <div className="flex items-center -space-x-2">
                        <div className="bg-gray-800 border-gray-600 border text-gray-300 rounded-full w-6 h-6 flex items-center justify-center text-xs">s</div>
                        <div className="bg-gray-800 border-gray-600 border text-gray-300 rounded-full w-6 h-6 flex items-center justify-center text-xs">s</div>
                        <div className="bg-gray-800 border-gray-600 border text-gray-300 rounded-full w-6 h-6 flex items-center justify-center text-xs">s</div>
                        <div className="bg-gray-800 border-gray-600 border text-gray-300 rounded-full w-6 h-6 flex items-center justify-center text-xs">s</div>
                    </div>
                    <div className="text-xs text-gray-400">
                        Trusted by 0+ business
                    </div>
                </div>
            </div>
            <div className="w-[50%] max-sm:w-full">
                <DashboardPreview />
            </div>
        </div>
    )
}