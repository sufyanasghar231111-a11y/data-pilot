export default function DataSetOverview() {
    return (
        <div className="w-[50%] card px-3 py-2 rounded-md">
            <h3 className="text-base font-semibold text-white mb-4">3. Dataset Overview</h3>

            <div className="mb-4">
                <p className="text-xs text-gray-300 mb-1">Total Rows Processed</p>
                <p className="text-3xl font-semibold text-white">48,250</p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="rounded-lg bg-teal-900/30 px-3 py-3">
                    <p className="text-xs text-gray-300 mb-2">Data Quality</p>
                    <p className="text-2xl font-semibold text-emerald-400">96%</p>
                </div>
                <div className="rounded-lg bg-teal-900/30 px-3 py-3">
                    <p className="text-xs text-gray-300 mb-2">Successful</p>
                    <p className="text-2xl font-semibold text-white">12</p>
                </div>
            </div>

            <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-gray-300">Failed Datasets</p>
                <p className="text-base font-semibold text-white">1</p>
            </div>

            <hr className="border-white/10 mb-4" />

            <div className="mb-2">
                <p className="text-xs text-gray-300 mb-2">Last Processing Date</p>
                <p className="text-base font-semibold text-white">28 November 2026</p>
            </div>
        </div>
    );
}