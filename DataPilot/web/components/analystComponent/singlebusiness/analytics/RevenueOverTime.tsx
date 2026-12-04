"use client"
import { CustomTooltip, data } from "@/components/ownerpagecomponent/AllBusinesscomponent/analytics/Revenue";
import { RiCalendarLine, RiLineChartLine } from "@remixicon/react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
export default function RevenueOverTime() {
    const X_TICKS = [1, 7, 14, 21, 31]
    const formatK = (v: number) => (v === 0 ? "0" : `${v / 1000}k`)
    return (
        <div className="w-[65%] card rounded-md px-3 py-2">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <RiLineChartLine size={20} className=" text-blue-500" />
                    <h1 className="text-sm font-semibold">Revenue Over Time</h1>
                </div>
                <div className="rounded-md px-3 py-1.5 bg-[#0F172B] text-sm text-gray-300 flex items-center gap-3">
                    <RiCalendarLine className="text-blue-400" size={18} />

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
            <div className="h-[240px] mt-3">
                <ResponsiveContainer width='100%' height='100%'>
                    <AreaChart
                        data={data}
                        margin={{ top: 10, right: 16, left: -10, bottom: 0 }}
                    >
                        <defs>
                            <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.45} />
                                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.03} />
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
                                stroke: "#3b82f6",
                                strokeDasharray: "4 4",
                                strokeWidth: 1.5,
                            }}
                            defaultIndex={22}
                        />

                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#3b82f6"
                            strokeWidth={2}
                            fill="url(#revenueFill)"
                            dot={false}
                            activeDot={{ r: 5, stroke: "#fff", strokeWidth: 2 }}
                        />

                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}