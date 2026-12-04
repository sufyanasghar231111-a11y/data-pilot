import {
    RiUploadCloud2Line,
    RiFileExcel2Line,
    RiFileTextLine
} from "@remixicon/react";

export default function UploadDataSet() {
    return (
        <div className="card w-[40%] rounded-lg px-4 py-4">
            <div className="mb-4 flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10">
                    <RiUploadCloud2Line size={18} className="text-blue-400" />
                </div>
                <div>
                    <h2 className="text-sm font-semibold text-gray-200">
                        Upload Dataset
                    </h2>
                    <p className="mt-0.5 text-[11px] text-gray-400">
                        Import your business data
                    </p>
                </div>
            </div>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-[#3B4B67] bg-[#151F35]/60 px-4 py-7 text-center transition-colors hover:border-blue-500/50 hover:bg-blue-500/5">
                <input
                    type="file"
                    accept=".csv,text/csv"
                    className="hidden"
                />

                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                    <RiUploadCloud2Line size={27} />
                </div>

                <h3 className="text-xs font-semibold text-gray-200">
                    Drop your CSV file here
                </h3>
                <p className="mt-1 text-[11px] text-gray-500">
                    or <span className="font-medium text-blue-400">browse files</span> from your device
                </p>
                <span className="mt-3 rounded-md bg-[#26334B] px-2.5 py-1 text-[10px] text-gray-400">
                    CSV files only · Max 10 MB
                </span>
            </label>

            <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[11px] text-gray-400">
                    <RiFileExcel2Line size={16} className="text-green-400" />
                    <span>Supported format: CSV</span>
                </div>

                <button className="flex items-center gap-1.5 text-[11px] font-medium text-blue-400 transition-colors hover:text-blue-300">
                    <RiFileTextLine size={15} />
                    Sample CSV
                </button>
            </div>
        </div>
    );
}