import { RiStore2Fill } from "@remixicon/react";

export default function AiInsightHeader() {
    return (
        <div className="px-4 pt-20 flex items-center gap-5 fixed w-[80%] bg-[#0B1224]">
            <div className="w-10 h-10">
                <RiStore2Fill className="w-full h-full text-blue-500" />
            </div>
            <div className="border-l border-gray-700">
                <div className="flex items-center gap-3 pl-5">
                    <div className="text-2xl font-semibold">TechMart Store</div>
                    <button className="text-xs px-3 py-1 rounded-full bg-green-500/10 text-green-500">Active</button>
                </div>
                <div className="text-[12px] text-gray-400 flex items-center gap-2 pl-5">
                    Retail & E-commerce <span className="border-2 border-gray-500 rounded-full"></span> Business Owner
                </div>
            </div>
        </div>
    )
}