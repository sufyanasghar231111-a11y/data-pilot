import { RiListRadio } from "@remixicon/react";

type Sale = {
    date: string;
    orders: number;
    revenue: number;
    aov: number;
};

const sales: Sale[] = [
    { date: "Nov 30, 2026", orders: 1284, revenue: 84260, aov: 65.62 },
    { date: "Nov 29, 2026", orders: 1247, revenue: 81920, aov: 65.71 },
    { date: "Nov 28, 2026", orders: 1212, revenue: 78450, aov: 64.72 },
];

const COLS = "grid grid-cols-[minmax(0,1.5fr)_1fr_1fr_1.2fr] items-center gap-2";

export default function AnalyticSale() {
    return (
        <div className="card px-3 py-2 rounded-md w-[50%]">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <RiListRadio size={20} className="text-blue-500" />
                    <h1 className="text-sm font-semibold">Sales Breakdown</h1>
                </div>
            </div>

            <div className="mt-3 text-sm">
                <div className={`${COLS} px-2 py-2 text-xs text-gray-400 font-medium border-b border-white/10`}>
                    <span>Date</span>
                    <span className="text-right">Orders</span>
                    <span className="text-right">Revenue</span>
                    <span className="text-right">Average Order Value</span>
                </div>

                {sales.map((s) => (
                    <div
                        key={s.date}
                        className={`${COLS} px-2 py-2.5 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors`}
                    >
                        <span className="font-medium truncate">{s.date}</span>
                        <span className="text-right">{s.orders}</span>
                        <span className="text-right">${s.revenue}</span>
                        <span className="text-right">${s.aov}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}