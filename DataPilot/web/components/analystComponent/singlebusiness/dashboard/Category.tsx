"use client"
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

export default function Category() {

    const data = [
        { label: "Electronics", percentage: 45, color: "#8b5cf6" },
        { label: "Accessories", percentage: 25, color: "#3b82f6" },
        { label: "Home & Living", percentage: 15, color: "#06b6d4" },
    ];

    return (
        <div className="w-[40%] card rounded-md px-2 py-3">
            <div className="text-sm font-semibold">Sales By Category</div>
            <div className="pt-5 flex items-center">
                <div className="w-[50%] h-[220px] relative">
                    <ResponsiveContainer width='100%' height='100%'>
                        <PieChart>
                            <Pie data={data} dataKey='percentage' nameKey='label' innerRadius='62%' outerRadius='85%' paddingAngle={1}>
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
                        <h1 className="text-xl font-semibold">Rs 800k</h1>
                        <h1 className="text-xs text-gray-300">Total Revenue</h1>
                    </div>
                </div>
                <div className="w-[50%] flex flex-col gap-5 mt-5">
                    {data.map((item) => (
                        <div key={item.label}>
                            <div className="flex items-center justify-between gap-2 mb-2">
                                <div className="flex items-center gap-2 min-w-0">
                                    <span
                                        className="w-2.5 h-2.5 rounded-full shrink-0"
                                        style={{ backgroundColor: item.color }}
                                    />
                                    <span className="text-xs text-gray-300 truncate">
                                        {item.label}
                                    </span>
                                </div>

                                <span className="text-xs font-semibold text-gray-200">
                                    {item.percentage}%
                                </span>
                            </div>

                            <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                                <div
                                    className="h-full rounded-full"
                                    style={{
                                        width: `${item.percentage}%`,
                                        backgroundColor: item.color,
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}