/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import { RiCalendarLine, RiLineChartLine } from "@remixicon/react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
    { date: "Oct 1", revenue: 2200, users: 3 },
    { date: "Oct 2", revenue: 2400, users: 4 },
    { date: "Oct 3", revenue: 2500, users: 4 },
    { date: "Oct 4", revenue: 3400, users: 5 },
    { date: "Oct 5", revenue: 4400, users: 6 },
    { date: "Oct 6", revenue: 4100, users: 8 },
    { date: "Oct 7", revenue: 4000, users: 9 },
    { date: "Oct 8", revenue: 0, users: 9 },
    { date: "Oct 9", revenue: 4600, users: 9 },
    { date: "Oct 10", revenue: 4700, users: 10 },
    { date: "Oct 11", revenue: 6100, users: 11 },
    { date: "Oct 12", revenue: 6000, users: 12 },
    { date: "Oct 13", revenue: 6500, users: 12 },
    { date: "Oct 14", revenue: 5600, users: 10 },
    { date: "Oct 15", revenue: 5000, users: 9 },
    { date: "Oct 16", revenue: 5100, users: 9 },
    { date: "Oct 17", revenue: 5300, users: 10 },
    { date: "Oct 18", revenue: 5900, users: 11 },
    { date: "Oct 19", revenue: 6600, users: 13 },
    { date: "Oct 20", revenue: 6400, users: 13 },
    { date: "Oct 21", revenue: 1000, users: 14 },
    { date: "Oct 22", revenue: 6300, users: 13 },
    { date: "Oct 23", revenue: 6400, users: 13 },
    { date: "Oct 24", revenue: 8240, users: 12 },
    { date: "Oct 25", revenue: 7000, users: 12 },
    { date: "Oct 26", revenue: 6000, users: 12 },
    { date: "Oct 27", revenue: 6200, users: 13 },
    { date: "Oct 28", revenue: 6500, users: 13 },
    { date: "Oct 29", revenue: 7200, users: 15 },
    { date: "Oct 30", revenue: 7600, users: 16 },
    { date: "Oct 31", revenue: 8300, users: 17 },
];

export function CustomTooltip({ active, payload, label }: any) {
    if (!active || !payload?.length) return null;
    const revenue = payload.find((p: any) => p.dataKey === "revenue");
    const users = payload.find((p: any) => p.dataKey === "users");

    return (
        <div className="rounded-md border border-[#2b3260] bg-[#1a1f3a] px-3 py-2 text-xs shadow-lg">
            <p className="mb-1 font-semibold text-white">{label}</p>
            {revenue && (
                <p className="flex items-center gap-1.5 text-gray-300">
                    <span className="h-2 w-2 rounded-full bg-purple-500" />
                    ${revenue.value.toLocaleString()}
                </p>
            )}
            {users && (
                <p className="flex items-center gap-1.5 text-gray-300">
                    <span className="h-2 w-2 rounded-full bg-blue-500" />
                    {users.value} Users
                </p>
            )}
        </div>
    );
}

export default function RevenueUserOverview() {
    const xTicks = ["Oct 3", "Oct 11", "Oct 17", "Oct 24", "Oct 31"];
    return (
        <div className="w-[64%] card rounded-md px-3 py-2">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <RiLineChartLine size={20} className=" text-blue-500" />
                    <h1 className="text-sm font-semibold">Analytics Overview</h1>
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
            <div className="mt-3 px-15 flex gap-3 items-center">
                <button className="text-xs flex items-center gap-1.5"> <span className="w-2 h-2 rounded-full bg-purple-500"></span> Revenue</button>
                <button className="text-xs flex items-center gap-1.5"> <span className="w-2 h-2 rounded-full bg-blue-500"></span> Users</button>
            </div>
            <div className=" h-[225px]">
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
                            activeDot={{ r: 5, fill: "#0b0f1e", stroke: "#fff", strokeWidth: 2 }}
                        />

                        <Area
                            yAxisId="right"
                            type="monotone"
                            dataKey="users"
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