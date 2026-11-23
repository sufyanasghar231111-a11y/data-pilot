"use client"
import { RiBuilding2Line } from "@remixicon/react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

export default function AnalyticsByBusiness() {

    const data = [
        { label: "TechNova Solutions", value: 10, revenue: 45000, percentage: 45, color: "#8b5cf6" },
        { label: "CloudSphere Ltd", value: 4, revenue: 25000, percentage: 25, color: "#3b82f6" },
        { label: "PixelCraft Studio", value: 3, revenue: 15000, percentage: 15, color: "#06b6d4" },
        { label: "NexGen Retail", value: 1, revenue: 10000, percentage: 10, color: "#10b981" },
        { label: "Vertex Analytics", value: 7, revenue: 5000, percentage: 5, color: "#f97316" },
    ]


    return (
        <div className="w-[37%] card rounded-md px-3 py-2">
            <div className="flex items-center gap-2.5">
                <RiBuilding2Line className="text-purple-400" size={20} />
                <h1 className="text-sm font-semibold text-white">
                    Analytics by Business
                </h1>
            </div>
            <div className="flex  mt-5">
                <div className="w-[50%]  h-[240px] relative">
                    <ResponsiveContainer width='100%' height='100%'>
                        <PieChart>
                            <Pie data={data} dataKey='value' nameKey='label' innerRadius='62%' outerRadius='85%' paddingAngle={3}>
                                {data.map((d, i) => (
                                    <Cell
                                        key={i}
                                        fill={d.color}
                                        stroke="none"
                                    />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{
                                background: "#1f2335",
                                border: "1px solid #252938",
                                borderRadius: 6,
                                fontSize: "12px",
                            }}
                                labelStyle={{ color: "#fff" }}
                                wrapperStyle={{ zIndex: 1000 }}
                            />
                        </PieChart>
                    </ResponsiveContainer>

                    <div className=" absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                        <h1 className="text-2xl font-semibold">5</h1>
                        <h1 className="text-xs text-gray-300">Businesses</h1>
                    </div>
                </div>
                <div className="w-[50%] flex flex-col gap-1 pt-6">
                    {
                        data.map((elem, index) => {
                            return <div key={index} className="flex items-center justify-between gap-2 py-2 border-b border-[#26334B] last:border-0">

                                <div className="flex items-center gap-2 flex-1 min-w-0">
                                    <span style={{backgroundColor:`${elem.color}`}} className={`w-2.5 h-2.5 rounded-full  shrink-0`}></span>
                                    <h1 className="text-sm text-gray-300 truncate">
                                        {elem.label}
                                    </h1>
                                </div>

                                <div className="text-sm font-medium text-white tabular-nums">
                                    ${elem.revenue}
                                </div>

                                <div className="text-sm font-semibold  w-12 text-right tabular-nums">
                                    {elem.percentage}%
                                </div>

                            </div>
                        })
                    }

                </div>
            </div>
        </div>
    )
}