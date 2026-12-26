import {
    RiBarChartFill,
    RiSparklingFill,
    RiLightbulbFill,
    RiArrowRightLongLine,
    RiStockLine,
    RiInformationFill,
    RiCalendarCheckFill,
} from "@remixicon/react";
import { ResponsiveContainer, ComposedChart, Area, Line } from "recharts";

// ---- Easy data: just edit these ----
const forecastValue = "Rs. 920,000";
const confidence = "±8% confidence range";

const sales = [30, 10, 33, 40, 46, 52, 58];
const prediction = [58, 62, 80];

const actions = [
    { text: "Increase stock for Wireless Headphones", icon: RiStockLine, color: "bg-emerald-600/20 text-emerald-400" },
    { text: "Investigate Clothing sales decline", icon: RiInformationFill, color: "bg-blue-600/20 text-blue-400" },
    { text: "Plan for 18–20% revenue growth next month", icon: RiCalendarCheckFill, color: "bg-purple-600/20 text-purple-400" },
];

const data = [
    ...sales.map((v) => ({ actual: v })),
    ...prediction.slice(1).map((v) => ({ predicted: v })),
];

data[sales.length - 1] = { actual: sales[sales.length - 1], predicted: prediction[0] };

export default function ForecastAndActions() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 w-full pt-3">
            <div className="px-4 py-3 rounded-md card">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <RiBarChartFill size={20} className="text-blue-500" />
                        <div className="text-sm font-semibold">
                            Sales Forecast
                        </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-blue-300 bg-blue-600/20 px-2.5 py-1 rounded-md">
                        <RiSparklingFill size={14} />
                        AI Prediction
                    </div>
                </div>

                <div className="flex items-end justify-between mt-4">
                    <div>
                        <div className="text-3xl font-bold">{forecastValue}</div>
                        <div className="text-xs text-gray-400 mt-1">{confidence}</div>
                    </div>

                    <div className="w-3/5 h-24">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={data}>
                                <Area type="monotone" dataKey="actual" stroke="#8b5cf6" strokeWidth={2.5} fill="#8b5cf6" fillOpacity={0.2} dot={false} />
                                <Line type="monotone" dataKey="predicted" stroke="#e5e7eb" strokeWidth={2} strokeDasharray="4 4" dot={false} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="px-4 py-1.5 rounded-md card">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <RiLightbulbFill size={22} className="text-yellow-400" />
                        <div className="text-sm font-semibold">Recommended Actions</div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-blue-400 group cursor-pointer">
                        View All
                        <RiArrowRightLongLine size={18} className="group-hover:translate-x-1 transition-all duration-300" />
                    </div>
                </div>

                <div className="mt-3 space-y-3">
                    {actions.map(({ text, icon: Icon, color }) => (
                        <div key={text} className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-md flex items-center justify-center ${color}`}>
                                <Icon size={18} />
                            </div>
                            <p className="text-sm">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}