import { RiUploadCloud2Line } from "@remixicon/react";

export default function DataSetHeader() {
    return (
        <div className="pt-20 px-4">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold text-white">
                        Datasets
                    </h1>
                    <p className="text-sm text-gray-400 mt-1">
                        Manage and inspect the datasets available for this business
                    </p>
                </div>

                <button className="flex items-center gap-2 bg-[#172554] hover:bg-[#1E3A8A] border border-[#1E40AF]/60 text-blue-100 px-4 py-2.5 rounded text-sm font-medium transition-all duration-200">
                    <RiUploadCloud2Line className="w-5 h-5" />
                    <span>Upload Dataset</span>
                </button>
            </div>
        </div>
    )
}