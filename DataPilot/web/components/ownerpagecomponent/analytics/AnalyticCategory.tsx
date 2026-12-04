import { RiBox3Line } from "@remixicon/react";

const categories = [
    { name: "Electronics", revenue: 32000 },
    { name: "Fashion", revenue: 21200 },
    { name: "Home & Living", revenue: 16880 },
    { name: "Sports", revenue: 8420 },
    { name: "Others", revenue: 5760 },
];

const total = categories.reduce((sum, c) => sum + c.revenue, 0);
const max = Math.max(...categories.map((c) => c.revenue));

const formatCurrency = (value: number) => `$${value.toLocaleString("en-US")}`;

export default function AnalyticCategory() {
    return (
        <div className="px-3 py-3 rounded-md card w-[40%]">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <RiBox3Line size={20} className="text-blue-500" />
                    <h1 className="text-sm font-semibold">Revenue By Product Category</h1>
                </div>
            </div>

            <div className="mt-6 flex flex-col gap-4">
                {categories.map((item) => {
                    const percent = Math.round((item.revenue / total) * 100);
                    const width = (item.revenue / max) * 100;

                    return (
                        <div key={item.name} className="flex items-center gap-3 text-sm">
                            <span className="w-28 shrink-0 truncate">{item.name}</span>

                            <div className="flex-1 border-l border-gray-500/40 py-0.5">
                                <div
                                    className={`h-5 rounded-r-md bg-violet-500 transition-all duration-500`}
                                    style={{ width: `${width}%` }}
                                />
                            </div>

                            <span className="w-16 shrink-0 text-right font-semibold">
                                {formatCurrency(item.revenue)}
                            </span>
                            <span className="w-9 shrink-0 text-right text-gray-400">
                                {percent}%
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}