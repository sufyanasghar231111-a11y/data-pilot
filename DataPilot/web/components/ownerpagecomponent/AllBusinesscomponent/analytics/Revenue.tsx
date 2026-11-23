"use client"
import { RiCalendarLine, RiLineChartLine } from "@remixicon/react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"


const data = [
    { day: 1, value: 4000 },
    { day: 2, value: 5200 },
    { day: 3, value: 6500 },
    { day: 4, value: 7700 },
    { day: 5, value: 7400 },
    { day: 6, value: 7100 },
    { day: 7, value: 7000 },
    { day: 8, value: 8200 },
    { day: 9, value: 9500 },
    { day: 10, value: 10700 },
    { day: 11, value: 10300 },
    { day: 12, value: 9800 },
    { day: 13, value: 9400 },
    { day: 14, value: 9200 },
    { day: 15, value: 10 },
    { day: 16, value: 10000 },
    { day: 17, value: 10300 },
    { day: 18, value: 10500 },
    { day: 19, value: 10900 },
    { day: 20, value: 11400 },
    { day: 21, value: 12600 },
    { day: 22, value: 13700 },
    { day: 23, value: 14820 },
    { day: 24, value: 14200 },
    { day: 25, value: 13500 },
    { day: 26, value: 12800 },
    { day: 27, value: 13400 },
    { day: 28, value: 14300 },
    { day: 29, value: 15000 },
    { day: 30, value: 15500 },
    { day: 31, value: 16000 },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.length) return null;
    const { day, value } = payload[0].payload;
    return (
        <div className="rounded-md bg-[#1E293B] border border-slate-700 px-3 py-1.5 shadow-lg text-center">
            <p className="text-sm font-semibold text-white">
                ${value.toLocaleString()}
            </p>
            <p className="text-xs text-gray-400">Oct {day}</p>
        </div>
    );
};


export default function Revenue() {

    const X_TICKS = [1, 7, 14, 21, 31]
    const formatK = (v: number) => (v === 0 ? "0" : `${v / 1000}k`)

    return (
        <div className="w-[63%] card px-3 py-2 rounded-md">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <RiLineChartLine size={20} className=" text-purple-500" />
                    <h1 className="text-sm font-semibold">Revenue Overview</h1>
                </div>
                <div className="rounded-md px-3 py-1.5 bg-[#0F172B] text-sm text-gray-300 flex items-center gap-3">
                    <RiCalendarLine className="text-purple-400" size={18} />

                    <input
                        type="date"
                        className="bg-transparent outline-none text-gray-300 text-xs"
                    />

                    <span className="text-gray-500">to</span>

                    <input
                        type="date"
                        className="bg-transparent outline-none text-gray-300 text-xs"
                    />
                </div>
            </div>
            <div className="h-[240px] mt-4">
                <ResponsiveContainer width='100%' height='100%'>
                    <AreaChart
                        data={data}
                        margin={{ top: 10, right: 16, left: -10, bottom: 0 }}
                    >
                        <defs>
                            <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.45} />
                                <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.03} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#334155"
                            strokeOpacity={0.6}
                        />

                        <XAxis
                            dataKey="day"
                            type="number"
                            domain={[1, 31]}
                            ticks={X_TICKS}
                            tickFormatter={(d) => `Oct ${d}`}
                            tickLine={false}
                            axisLine={{ stroke: "#334155" }}
                            tick={{ fill: "#94a3b8", fontSize: 12 }}
                        />

                        <YAxis
                            domain={[0, 20000]}
                            ticks={[0, 5000, 10000, 15000, 20000]}
                            tickFormatter={formatK}
                            tickLine={false}
                            axisLine={false}
                            tick={{ fill: "#94a3b8", fontSize: 12 }}
                        />

                        <Tooltip
                            content={<CustomTooltip />}
                            cursor={{
                                stroke: "#8b5cf6",
                                strokeDasharray: "4 4",
                                strokeWidth: 1.5,
                            }}
                            defaultIndex={22} 
                        />

                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#8b5cf6"
                            strokeWidth={2}
                            fill="url(#revenueFill)"
                            dot={false}
                            activeDot={{ r: 5, fill: "#8b5cf6", stroke: "#fff", strokeWidth: 2 }}
                        />

                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}