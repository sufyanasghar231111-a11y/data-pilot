"use client"
import { data } from "@/components/ownerpagecomponent/AllBusinesscomponent/analytics/AnalyticsByBusiness";
import { RiPieChart2Fill } from "@remixicon/react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

export default function SalesByCategory() {
    return (
        <div className="w-[35%] card px-3 py-2 rounded-md">
            <div className="flex items-center gap-2.5">
                <RiPieChart2Fill className="text-blue-400" size={20} />
                <h1 className="text-sm font-semibold text-white">
                    Sales by Category
                </h1>
            </div>
            <div className="flex mt-5">
                <div className="w-[50%] h-[240px] relative">
                    <ResponsiveContainer width='100%' height='100%'>
                        <PieChart>
                            <Pie data={data} dataKey='value' nameKey='label' innerRadius='62%' outerRadius='85%' paddingAngle={1}>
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
                        <h1 className="text-xl font-semibold">Rs. 890K</h1>
                        <h1 className="text-xs text-gray-300">Total Revenue</h1>
                    </div>

                </div>
                <div className="w-[50%] flex flex-col gap-1 pt-6">
                    {
                        data.map((elem, index) => {
                            return <div key={index} className="flex items-center justify-between gap-2 py-2 border-b border-[#26334B] last:border-0">

                                <div className="flex items-center gap-2 flex-1 min-w-0">
                                    <span style={{ backgroundColor: `${elem.color}` }} className={`w-2.5 h-2.5 rounded-full  shrink-0`}></span>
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