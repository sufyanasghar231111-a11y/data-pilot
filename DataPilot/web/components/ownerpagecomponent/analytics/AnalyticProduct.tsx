import { RiTrophyFill, RiArrowUpLine, RiArrowDownLine } from "@remixicon/react";

type Product = {
    id: number;
    name: string;
    units: number;
    revenue: number;
    change: number; // percentage, negative = down
};

const products: Product[] = [
    { id: 1, name: "Wireless Earbuds", units: 840, revenue: 25200, change: 14.2 },
    { id: 2, name: "Smart Watch", units: 620, revenue: 18600, change: 11.7 },
    { id: 3, name: "Laptop Stand", units: 480, revenue: 14400, change: 9.1 },
];

// Shared column template so the header and every row line up
const COLS = "grid grid-cols-[2.5rem_minmax(0,2fr)_1fr_1fr_1fr] items-center gap-2";

export default function AnalyticProduct() {
    return (
        <div className="card px-3 py-2 rounded-md w-[50%]">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <RiTrophyFill size={20} className="text-blue-500" />
                    <h1 className="text-sm font-semibold">Top Products</h1>
                </div>
            </div>

            <div className="mt-3 text-sm">
                {/* Header */}
                <div className={`${COLS} px-2 py-2 text-xs text-gray-400 font-medium border-b border-white/10`}>
                    <span>#</span>
                    <span>Product</span>
                    <span className="text-right">Units Sold</span>
                    <span className="text-right">Revenue</span>
                    <span className="text-right">Change</span>
                </div>

                {/* Rows */}
                {products.map((p) => {
                    const up = p.change >= 0;
                    return (
                        <div
                            key={p.id}
                            className={`${COLS} px-2 py-2.5 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors`}
                        >
                            <span className="text-gray-400">{p.id}</span>
                            <span className="font-medium truncate">{p.name}</span>
                            <span className="text-right">{p.units}</span>
                            <span className="text-right">{p.revenue}</span>
                            <span
                                className={`flex items-center justify-end gap-0.5 font-medium ${up ? "text-green-400" : "text-red-400"
                                    }`}
                            >
                                {up ? <RiArrowUpLine size={14} /> : <RiArrowDownLine size={14} />}
                                {Math.abs(p.change)}%
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}