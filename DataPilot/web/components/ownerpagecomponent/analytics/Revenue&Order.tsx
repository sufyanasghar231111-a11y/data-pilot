"use client"

import { RiLineChartLine } from "@remixicon/react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CustomTooltip } from "../dashboard/RevenueUserOverview";

const data = [
    { date: "Oct 1", revenue: 2200, orders: 3 },
    { date: "Oct 2", revenue: 2400, orders: 4 },
    { date: "Oct 3", revenue: 2500, orders: 4 },
    { date: "Oct 4", revenue: 3400, orders: 5 },
    { date: "Oct 5", revenue: 4400, orders: 6 },
    { date: "Oct 5", revenue: 4400, orders: 6 },
    { date: "Oct 5", revenue: 4400, orders: 6 },
    { date: "Oct 5", revenue: 4400, orders: 6 },
    { date: "Oct 5", revenue: 4400, orders: 6 },
    { date: "Oct 5", revenue: 4400, orders: 6 },
    { date: "Oct 5", revenue: 4400, orders: 6 },
    { date: "Oct 5", revenue: 4400, orders: 6 },
    { date: "Oct 5", revenue: 44000, orders: 6 },
    { date: "Oct 5", revenue: 4400, orders: 6 },
    { date: "Oct 5", revenue: 440, orders: 6 },
    { date: "Oct 5", revenue: 4400, orders: 6 },
    { date: "Oct 5", revenue: 440, orders: 6 },
    { date: "Oct 5", revenue: 4400, orders: 6 },
    { date: "Oct 5", revenue: 4400, orders: 6 },
    { date: "Oct 6", revenue: 41000, orders: 8 },
];

export default function RevenueOrder() {
    const xTicks = ["Oct 3", "Oct 11", "Oct 17", "Oct 24", "Oct 31"];
    return (
        <div className="w-[60%] card rounded-md px-3 py-2">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <RiLineChartLine size={20} className=" text-blue-500" />
                    <h1 className="text-sm font-semibold">Analytics Overview</h1>
                </div>
                <div className=" flex gap-5 items-center">
                    <button className="text-xs flex items-center gap-1.5"> <span className="w-2 h-2 rounded-full bg-purple-500"></span> Revenue</button>
                    <button className="text-xs flex items-center gap-1.5"> <span className="w-2 h-2 rounded-full bg-blue-500"></span> Orders</button>
                </div>
            </div>
            <div className=" h-[225px] mt-3">
                <ResponsiveContainer width='100%' height='100%'>
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                        <defs>
                            <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.45} />
                                <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.02} />
                            </linearGradient>
                            <linearGradient id="userGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.35} />
                                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.02} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid
                            vertical={false}
                            stroke="rgba(255,255,255,0.05)"
                        />
                        <XAxis
                            dataKey="date"
                            ticks={xTicks}
                            interval={0}
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#7d86ad", fontSize: 11 }}
                        />
                        <YAxis
                            yAxisId='left'
                            domain={[0, 10000]}
                            ticks={[0, 2000, 4000, 6000, 8000, 10000]}
                            tickFormatter={(v) => (v === 0 ? "0" : `${v / 1000}k`)}
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#7d86ad", fontSize: 11 }}
                        />
                        <YAxis yAxisId="right" domain={[0, 24]} hide />
                        <Tooltip
                            content={<CustomTooltip />}
                            cursor={{
                                stroke: "rgba(255,255,255,0.18)",
                                strokeDasharray: "4 4",
                            }}
                        />

                        <Area
                            yAxisId="left"
                            type="monotone"
                            dataKey="revenue"
                            stroke="#8b5cf6"
                            strokeWidth={2}
                            fill="url(#revGrad)"
                            activeDot={{ r: 4, fill: "#0b0f1e", stroke: "#fff", strokeWidth: 2 }}
                        />
                        <Area
                            yAxisId="right"
                            type="monotone"
                            dataKey="orders"
                            stroke="#3b82f6"
                            strokeWidth={2}
                            fill="url(#userGrad)"
                            activeDot={{ r: 4, fill: "#3b82f6", stroke: "#0b0f1e", strokeWidth: 2 }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}