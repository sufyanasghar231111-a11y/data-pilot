import CountUp from "react-countup";
import StatData from "./StatData";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { RiArrowUpLongLine } from "@remixicon/react";

export default function DataQualityStat() {
    const data = StatData()
    const statData = [
        { label: 'Quality Score', value: 92, color: '#8b5cf6' }
    ]
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3  pt-2 pb-2">
            <div
                className="w-full min-h-[130px] rounded-xl border border-[#26334B] bg-[#111C33] py-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5 group"
            >
                <div className="flex justify-between items-center">
                    <div className="w-[50%] h-[100px] relative ">
                        <ResponsiveContainer width='100%' height='100%'>
                            <PieChart>
                                <Pie data={statData} dataKey='value' nameKey='label' innerRadius='62%' outerRadius='85%' paddingAngle={3}>
                                    {statData.map((d, i) => (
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
                                    fontSize: "10px",
                                }}
                                    labelStyle={{ color: "#fff" }}
                                    wrapperStyle={{ zIndex: 1000 }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className=" absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                            <h1 className="text-md font-semibold">79.9%</h1>
                        </div>
                    </div>
                    <div className="w-[50%] text-xs text-gray-400">
                        <div>Overall Quality Score</div>
                        <div className="flex items-center gap-1 text-green-500 text-xs">
                            <RiArrowUpLongLine size={18} />
                            +4.2% this month
                        </div>
                    </div>
                </div>
            </div>
            {data.map((elem, index) => {
                const Icon = elem.icon;

                return (
                    <div
                        key={index}
                        className="w-full min-h-[130px] rounded-xl border border-[#26334B] bg-[#111C33] p-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5 group"
                    >
                        <div className="flex gap-4">
                            <div className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-lg ${elem.color}`}>
                                <Icon size={30}
                                    className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
                                />
                            </div>

                            <div className="min-w-0">
                                <p className="text-sm font-medium text-slate-400 truncate">
                                    {elem.name}
                                </p>

                                <h1 className="text-3xl font-semibold tracking-tight text-white">
                                    <CountUp
                                        start={0}
                                        end={elem.value}
                                        duration={2}
                                    />
                                </h1>
                                <span className="text-xs text-slate-400 pt-3">
                                    {elem.desc}
                                </span>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    )
}