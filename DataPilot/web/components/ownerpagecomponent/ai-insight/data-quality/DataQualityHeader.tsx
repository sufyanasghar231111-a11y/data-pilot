import { RiCheckFill } from "@remixicon/react";

export default function DataQualityHeader() {
    return (
        <div className="flex items-center justify-between pt-1">
            <div>
                <div className="text-xl font-semibold">Data Quality</div>
                <div className="text-xs text-gray-400">Monitor and improve your business data and health.</div>
            </div>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 text-sm rounded-full text-green-500 border border-green-500">
            <div className="p-0.5 rounded-full bg-green-500 text-black">
                <RiCheckFill size={15} />
            </div>
                Healthy
            </button>
        </div>
    )
}