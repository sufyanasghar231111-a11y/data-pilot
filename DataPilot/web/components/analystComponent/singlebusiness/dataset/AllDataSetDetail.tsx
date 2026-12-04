import {
    RiMoreLine,
    RiTableAltLine,
    RiArrowLeftSLine,
    RiArrowRightSLine,
} from "@remixicon/react";

export default function AllDataSetDetail() {
    const datasets = [
        {
            name: "sales_january.csv",
            description: "Monthly sales data",
            uploadedBy: "Sufyan Asghar",
            initials: "SA",
            rows: "1,000",
            columns: 9,
            status: "Completed",
            uploaded: "Nov 1, 2026",
            time: "2:00 PM",
        },
        {
            name: "sales_february.csv",
            description: "Monthly sales data",
            uploadedBy: "Ali Ahmed",
            initials: "AA",
            rows: "2,500",
            columns: 12,
            status: "Processing",
            uploaded: "Nov 5, 2026",
            time: "11:30 AM",
        },
        {
            name: "inventory_data.csv",
            description: "Product inventory records",
            uploadedBy: "Sufyan Asghar",
            initials: "SA",
            rows: "850",
            columns: 7,
            status: "Failed",
            uploaded: "Nov 8, 2026",
            time: "4:15 PM",
        },
    ];

    const statusStyle: Record<string, string> = {
        Completed: "bg-emerald-500/10 text-emerald-400",
        Processing: "bg-blue-500/10 text-blue-400",
        Failed: "bg-red-500/10 text-red-400",
    };

    return (
        <div className="px-4 pt-2 pb-4 w-full bg-[#0B1224]">
            <div className="card rounded-md overflow-hidden">

                <div className="w-full overflow-x-auto">
                    <div className="min-w-[950px]">

                        <div className="grid grid-cols-[2fr_1.6fr_0.8fr_0.8fr_1.2fr_1.7fr_0.6fr] items-center px-4 py-3 bg-[#111A34]/70 border-b border-[#26334B] text-xs font-medium text-gray-400">
                            <div>Dataset Name</div>
                            <div>Uploaded By</div>
                            <div>Rows</div>
                            <div>Columns</div>
                            <div>Status</div>
                            <div>Uploaded</div>
                            <div className="text-center">Actions</div>
                        </div>

                        {datasets.map((item, index) => (
                            <div
                                key={index}
                                className="grid grid-cols-[2fr_1.6fr_0.8fr_0.8fr_1.2fr_1.7fr_0.6fr] items-center px-4 py-3.5 border-b border-[#26334B]/60 last:border-0 hover:bg-[#17223B]/50 transition-colors text-sm"
                            >
                                <div className="flex items-center gap-3 min-w-0">
                                    <div className="w-9 h-9 shrink-0 rounded-md bg-blue-500/10 text-blue-400 flex items-center justify-center">
                                        <RiTableAltLine size={19} />
                                    </div>
                                    <div className="min-w-0">
                                        <h1 className="text-gray-200 font-medium truncate">
                                            {item.name}
                                        </h1>
                                        <p className="text-xs text-gray-500 mt-0.5 truncate">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 min-w-0">
                                    <div className="rounded-full w-8 h-8 shrink-0 flex items-center justify-center bg-gray-800 text-gray-300 text-xs border border-gray-700">
                                        {item.initials}
                                    </div>
                                    <span className="text-gray-300 truncate">
                                        {item.uploadedBy}
                                    </span>
                                </div>

                                <div className="text-gray-300 tabular-nums">
                                    {item.rows}
                                </div>

                                <div className="text-gray-300 tabular-nums">
                                    {item.columns}
                                </div>

                                <div>
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusStyle[item.status]}`}>
                                        {item.status}
                                    </span>
                                </div>

                                <div>
                                    <p className="text-gray-300 text-xs">
                                        {item.uploaded}
                                    </p>
                                    <p className="text-gray-500 text-xs mt-1">
                                        {item.time}
                                    </p>
                                </div>

                                <div className="flex justify-center">
                                    <button className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-[#26334B] transition">
                                        <RiMoreLine size={19} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex items-center justify-between px-4 py-3 border-t border-[#26334B]">

                    <p className="text-xs text-gray-500">
                        Showing <span className="text-gray-300">1–3</span> of{" "}
                        <span className="text-gray-300">24</span> datasets
                    </p>

                    <div className="flex items-center gap-1">
                        <button
                            disabled
                            className="w-8 h-8 rounded-md flex items-center justify-center text-gray-600 hover:bg-[#26334B] disabled:opacity-40"
                        >
                            <RiArrowLeftSLine size={19} />
                        </button>

                        <button className="w-8 h-8 rounded-md bg-blue-500/15 text-blue-400 text-xs font-medium">
                            1
                        </button>

                        <button className="w-8 h-8 rounded-md text-gray-400 hover:bg-[#26334B] text-xs">
                            2
                        </button>

                        <button className="w-8 h-8 rounded-md text-gray-400 hover:bg-[#26334B] text-xs">
                            3
                        </button>

                        <span className="text-gray-500 px-1">...</span>

                        <button className="w-8 h-8 rounded-md flex items-center justify-center text-gray-400 hover:bg-[#26334B]">
                            <RiArrowRightSLine size={19} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}