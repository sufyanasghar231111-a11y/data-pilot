import { RiSparkling2Fill, RiUser3Fill } from "@remixicon/react";

export default function AiChat() {
    return (
        <div className="w-full flex flex-col gap-6">

            <div className="flex items-start justify-end gap-2 pt-2">
                <div className="max-w-[85%] bg-blue-600/15 border border-blue-500/20 px-4 py-3 rounded-2xl rounded-tr-sm">
                    <p className="text-sm text-gray-200 leading-relaxed">
                        Which category generate the highest revenue?
                    </p>
                </div>

                <div className="shrink-0 w-8 h-8 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
                    <RiUser3Fill size={15} className="text-blue-400" />
                </div>
            </div>

            <div className="flex items-start gap-3">
                <div className="shrink-0 w-8 h-8 rounded-full bg-blue-500/15 border border-blue-500/20 flex items-center justify-center">
                    <RiSparkling2Fill size={16} className="text-blue-400" />
                </div>

                <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-blue-400 mb-2">
                        DataPilot AI
                    </p>

                    <div className="bg-[#111C33] border border-[#26334B] px-4 py-3 rounded-2xl rounded-tl-sm">
                        <p className="text-sm text-gray-300 leading-7">
                            Based on your business sales data, the Electronics
                            category generates the highest revenue.

                            <br /><br />

                            It contributes approximately 42% of total revenue,
                            making it your strongest-performing category.
                        </p>

                        <div className="mt-4 pt-3 border-t border-[#26334B]">
                            <p className="text-xs text-gray-500">
                                Based on your uploaded sales dataset
                            </p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}