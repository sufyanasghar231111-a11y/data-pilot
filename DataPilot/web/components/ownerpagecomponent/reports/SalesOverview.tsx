/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import { RiArrowUpLine, RiBox3Fill, RiMoneyDollarCircleFill, RiNumbersLine, RiShoppingCartFill } from "@remixicon/react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
    { date: "Jan", revenue: 42000, orders: 120 },
    { date: "Feb", revenue: 38000, orders: 105 },
    { date: "Mar", revenue: 45000, orders: 135 },
    { date: "Apr", revenue: 52000, orders: 148 },
    { date: "May", revenue: 48000, orders: 140 },
    { date: "Jun", revenue: 61000, orders: 175 },
    { date: "Jul", revenue: 58000, orders: 168 },
    { date: "Aug", revenue: 67000, orders: 195 },
    { date: "Sep", revenue: 63000, orders: 182 },
    { date: "Oct", revenue: 76000, orders: 215 },
    { date: "Nov", revenue: 82000, orders: 235 },
    { date: "Dec", revenue: 91000, orders: 2600 },
];

const stats = [
    {
        label: "Total Revenue",
        value: "Rs. 847,500",
        change: "+12.5%",
        icon: RiMoneyDollarCircleFill,
        iconColor: "text-purple-400",
        tile: "bg-purple-500/15 border-purple-500/30",
    },
    {
        label: "Total Orders",
        value: "1,240",
        change: "+8.3%",
        icon: RiShoppingCartFill,
        iconColor: "text-blue-400",
        tile: "bg-blue-500/15 border-blue-500/30",
    },
    {
        label: "Units Sold",
        value: "3,540",
        change: "+10.1%",
        icon: RiBox3Fill,
        iconColor: "text-orange-400",
        tile: "bg-orange-500/15 border-orange-500/30",
    },
];

export function CustomTooltip({ active, payload, label }: any) {
    if (!active || !payload?.length) return null;
    const revenue = payload.find((p: any) => p.dataKey === "revenue");
    const orders = payload.find((p: any) => p.dataKey === "orders");

    return (
        <div className="rounded-md border border-[#2b3260] bg-[#1a1f3a] px-3 py-2 text-xs shadow-lg">
            <p className="mb-1 font-semibold text-white">{label}</p>
            {revenue && (
                <p className="flex items-center gap-1.5 text-gray-300">
                    <span className="h-2 w-2 rounded-full bg-purple-500" />
                    ${revenue.value.toLocaleString()}
                </p>
            )}
            {orders && (
                <p className="flex items-center gap-1.5 text-gray-300">
                    <span className="h-2 w-2 rounded-full bg-blue-500" />
                    {orders.value} Orders
                </p>
            )}
        </div>
    );
}

export default function SalesOverview() {
    return (
        <div className="w-[67%] card px-3 py-2 rounded-md">
            <div className="flex items-center ">
                <div className="flex items-center gap-3">
                    <RiNumbersLine size={23} className=" text-blue-500" />
                    <h1 className="text-sm font-semibold">Analytics Overview</h1>
                </div>
            </div>
            <div className="flex items-center justify-between pt-4 pb-1">
                <div className="w-[70%] border-r border-gray-700 pr-3">
                    <div className="flex gap-3 items-center justify-end pr-10">
                        <button className="text-xs flex items-center gap-1.5"> <span className="w-2 h-2 rounded-full bg-purple-500"></span> Revenue</button>
                        <button className="text-xs flex items-center gap-1.5"> <span className="w-2 h-2 rounded-full bg-blue-500"></span> Orders</button>
                    </div>
                    <div className="h-[200px] ">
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
                <div className="w-[30%] px-3 pl-5">
                    <div className=" flex flex-col justify-between gap-4 py-1 w-full">
                        {stats.map(({ label, value, change, icon: Icon, iconColor, tile }) => (
                            <div key={label} className="flex items-center gap-3">
                                <div
                                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${tile}`}
                                >
                                    <Icon size={24} className={iconColor} />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-[10px] opacity-70 ">{label}</p>
                                    <p className="text-lg font-bold leading-tight ">{value}</p>
                                    <p className="flex items-center gap-0.5 text-xs font-medium text-green-500">
                                        <RiArrowUpLine size={13} />
                                        {change}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}