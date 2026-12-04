
import { RiArrowLeftSLine, RiArrowRightSFill, RiArrowRightSLine, RiCheckFill, RiDownload2Line, RiFileChartLine, RiMoreLine } from "@remixicon/react";

export default function DataSetAllDetail() {
    return (
        <div className="bg-[#0B1224] pb-3">
            <div className="px-4 rounded-md card pt-3 mx-3 ">

                <div className="grid grid-cols-[2fr_1.5fr_1fr_1fr_1.8fr_2fr_1.8fr] items-center border-b border-[#26334B] pb-3 text-xs font-medium text-gray-400">
                    <div>Dataset</div>
                    <div>Status</div>
                    <div>Row</div>
                    <div>Columns</div>
                    <div>Data Quality</div>
                    <div>Uploaded On</div>
                    <div className="flex items-center justify-center">Actions</div>
                </div>

                <div className="grid grid-cols-[2fr_1.5fr_1fr_1fr_1.8fr_2fr_1.8fr] items-center border-b border-[#26334B] py-2 text-sm text-gray-300 hover:bg-[#151F35] transition-colors">

                    <div className="flex items-center gap-3">
                        <RiFileChartLine className="text-green-500 text-xl shrink-0" />
                        <div>
                            <h1 className="text-gray-200 font-medium">sales_november.csv</h1>
                            <h1 className="text-xs text-gray-500 mt-1">200kb</h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 w-fit px-3 py-0.5 rounded-full bg-green-500/10 text-green-400 text-xs font-medium">
                        <RiCheckFill /> Completed
                    </div>

                    <div>2000</div>
                    <div>8</div>

                    <div>
                        <h1 className="mb-2 text-gray-300">98%</h1>
                        <div className="w-28 h-1.5 rounded-full bg-gray-700 overflow-hidden">
                            <div className="w-[98%] h-full bg-green-500 rounded-full"></div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-400">
                        <h1>Nov 27, 2026</h1>
                        <span className="w-1 h-1 rounded-full bg-gray-500"></span>
                        <h1>10:20 PM</h1>
                    </div>

                    <div className="flex items-center gap-3 text-gray-400 justify-center">
                        <RiDownload2Line className="text-lg cursor-pointer hover:text-blue-400 transition-colors" />
                        <RiMoreLine className="text-lg cursor-pointer hover:text-gray-200 transition-colors" />
                    </div>
                </div>
                <div className="grid grid-cols-[2fr_1.5fr_1fr_1fr_1.8fr_2fr_1.8fr] items-center border-b border-[#26334B] py-2 text-sm text-gray-300 hover:bg-[#151F35] transition-colors">

                    <div className="flex items-center gap-3">
                        <RiFileChartLine className="text-green-500 text-xl shrink-0" />
                        <div>
                            <h1 className="text-gray-200 font-medium">sales_november.csv</h1>
                            <h1 className="text-xs text-gray-500 mt-1">200kb</h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 w-fit px-3 py-0.5 rounded-full bg-green-500/10 text-green-400 text-xs font-medium">
                        <RiCheckFill /> Completed
                    </div>

                    <div>2000</div>
                    <div>8</div>

                    <div>
                        <h1 className="mb-2 text-gray-300">98%</h1>
                        <div className="w-28 h-1.5 rounded-full bg-gray-700 overflow-hidden">
                            <div className="w-[98%] h-full bg-green-500 rounded-full"></div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-400">
                        <h1>Nov 27, 2026</h1>
                        <span className="w-1 h-1 rounded-full bg-gray-500"></span>
                        <h1>10:20 PM</h1>
                    </div>

                    <div className="flex items-center gap-3 text-gray-400 justify-center">
                        <RiDownload2Line className="text-lg cursor-pointer hover:text-blue-400 transition-colors" />
                        <RiMoreLine className="text-lg cursor-pointer hover:text-gray-200 transition-colors" />
                    </div>
                </div>
                <div className="grid grid-cols-[2fr_1.5fr_1fr_1fr_1.8fr_2fr_1.8fr] items-center border-b border-[#26334B] py-2 text-sm text-gray-300 hover:bg-[#151F35] transition-colors">

                    <div className="flex items-center gap-3">
                        <RiFileChartLine className="text-green-500 text-xl shrink-0" />
                        <div>
                            <h1 className="text-gray-200 font-medium">sales_november.csv</h1>
                            <h1 className="text-xs text-gray-500 mt-1">200kb</h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 w-fit px-3 py-0.5 rounded-full bg-green-500/10 text-green-400 text-xs font-medium">
                        <RiCheckFill /> Completed
                    </div>

                    <div>2000</div>
                    <div>8</div>

                    <div>
                        <h1 className="mb-2 text-gray-300">98%</h1>
                        <div className="w-28 h-1.5 rounded-full bg-gray-700 overflow-hidden">
                            <div className="w-[98%] h-full bg-green-500 rounded-full"></div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-400">
                        <h1>Nov 27, 2026</h1>
                        <span className="w-1 h-1 rounded-full bg-gray-500"></span>
                        <h1>10:20 PM</h1>
                    </div>

                    <div className="flex items-center gap-3 text-gray-400 justify-center">
                        <RiDownload2Line className="text-lg cursor-pointer hover:text-blue-400 transition-colors" />
                        <RiMoreLine className="text-lg cursor-pointer hover:text-gray-200 transition-colors" />
                    </div>
                </div>
                <div className="grid grid-cols-[2fr_1.5fr_1fr_1fr_1.8fr_2fr_1.8fr] items-center border-b border-[#26334B] py-2 text-sm text-gray-300 hover:bg-[#151F35] transition-colors">

                    <div className="flex items-center gap-3">
                        <RiFileChartLine className="text-green-500 text-xl shrink-0" />
                        <div>
                            <h1 className="text-gray-200 font-medium">sales_november.csv</h1>
                            <h1 className="text-xs text-gray-500 mt-1">200kb</h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 w-fit px-3 py-0.5 rounded-full bg-green-500/10 text-green-400 text-xs font-medium">
                        <RiCheckFill /> Completed
                    </div>

                    <div>2000</div>
                    <div>8</div>

                    <div>
                        <h1 className="mb-2 text-gray-300">98%</h1>
                        <div className="w-28 h-1.5 rounded-full bg-gray-700 overflow-hidden">
                            <div className="w-[98%] h-full bg-green-500 rounded-full"></div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-400">
                        <h1>Nov 27, 2026</h1>
                        <span className="w-1 h-1 rounded-full bg-gray-500"></span>
                        <h1>10:20 PM</h1>
                    </div>

                    <div className="flex items-center gap-3 text-gray-400 justify-center">
                        <RiDownload2Line className="text-lg cursor-pointer hover:text-blue-400 transition-colors" />
                        <RiMoreLine className="text-lg cursor-pointer hover:text-gray-200 transition-colors" />
                    </div>
                </div>
                <div className="grid grid-cols-[2fr_1.5fr_1fr_1fr_1.8fr_2fr_1.8fr] items-center border-b border-[#26334B] py-2 text-sm text-gray-300 hover:bg-[#151F35] transition-colors">

                    <div className="flex items-center gap-3">
                        <RiFileChartLine className="text-green-500 text-xl shrink-0" />
                        <div>
                            <h1 className="text-gray-200 font-medium">sales_november.csv</h1>
                            <h1 className="text-xs text-gray-500 mt-1">200kb</h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 w-fit px-3 py-0.5 rounded-full bg-green-500/10 text-green-400 text-xs font-medium">
                        <RiCheckFill /> Completed
                    </div>

                    <div>2000</div>
                    <div>8</div>

                    <div>
                        <h1 className="mb-2 text-gray-300">98%</h1>
                        <div className="w-28 h-1.5 rounded-full bg-gray-700 overflow-hidden">
                            <div className="w-[98%] h-full bg-green-500 rounded-full"></div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-400">
                        <h1>Nov 27, 2026</h1>
                        <span className="w-1 h-1 rounded-full bg-gray-500"></span>
                        <h1>10:20 PM</h1>
                    </div>

                    <div className="flex items-center gap-3 text-gray-400 justify-center">
                        <RiDownload2Line className="text-lg cursor-pointer hover:text-blue-400 transition-colors" />
                        <RiMoreLine className="text-lg cursor-pointer hover:text-gray-200 transition-colors" />
                    </div>
                </div>

                <div className="flex items-center justify-between px-4 pb-3 pt-2 border-t border-[#26334B]">
                    <div className="text-xs text-gray-500">
                        Showing <span className="text-gray-300 font-medium">1-5</span> of <span className="text-gray-300 font-medium">12</span> datasets
                    </div>

                    <div className="flex items-center gap-1.5">
                        <div className="flex items-center justify-center w-8 h-8 rounded-md text-gray-500 hover:bg-[#1A2942] hover:text-gray-200 cursor-pointer transition-colors">
                            <RiArrowLeftSLine className="text-lg" />
                        </div>

                        <div className="flex items-center justify-center w-8 h-8 rounded-md bg-blue-500/15 text-blue-400 text-sm font-medium cursor-pointer">
                            1
                        </div>

                        <div className="flex items-center justify-center w-8 h-8 rounded-md text-gray-400 text-sm hover:bg-[#1A2942] hover:text-gray-200 cursor-pointer transition-colors">
                            2
                        </div>

                        <div className="flex items-center justify-center w-8 h-8 rounded-md text-gray-400 hover:bg-[#1A2942] hover:text-gray-200 cursor-pointer transition-colors">
                            <RiArrowRightSLine className="text-lg" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
