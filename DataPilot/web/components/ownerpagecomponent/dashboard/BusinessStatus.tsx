"use client"
import { useUpdateBusiness } from "@/contexts/BusinessContext";
import { RiUser3Fill } from "@remixicon/react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

export default function BusinessStatus() {
    const { stat } = useUpdateBusiness()
    const data = [
        { label: 'Active', value: stat.statusActive, color: '#8b5cf6' },
        { label: 'InActive', value: stat.statusInActive, color: '#06b6d4' },
        { label: 'Suspended', value: stat.statusSuspended, color: '#10b981' },
    ]

    const total = Number(stat.statusActive) + Number(stat.statusInActive) + Number(stat.statusSuspended)
    return (
        <div className="w-[35%] card px-3 py-2 rounded-md">
            <div className="flex items-center ">
                <div className="flex items-center gap-3">
                    <RiUser3Fill size={20} className=" text-blue-500" />
                    <h1 className="text-sm font-semibold">Business Status</h1>
                </div>
            </div>
            <div className="flex items-center ">
                <div className="w-[50%] h-[230px] relative mt-6">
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
                        <h1 className="text-2xl font-semibold">{total}</h1>
                        <h1 className="text-xs text-gray-300">Total</h1>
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

                                <div className="text-sm font-semibold  w-12 text-right tabular-nums">
                                    {elem.value}
                                </div>

                            </div>
                        })
                    }

                </div>
            </div>
        </div>
    )
}