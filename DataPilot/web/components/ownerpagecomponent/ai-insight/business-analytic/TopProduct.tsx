import { RiArrowRightLongLine, RiBox3Line, RiTrophyFill } from "@remixicon/react";

export default function TopProduct() {
    const data = [
        {
            name: 'Wireless Headphones',
            price: 390000
        },
        {
            name: 'Laptop Stand',
            price: 260000
        },
        {
            name: 'Smart Watch',
            price: 100000
        },
    ]

    const total = data.reduce((sum, elem) => sum + elem.price, 0)

    return (
        <div className="w-[36%] card px-3 py-2 rounded-md">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <RiTrophyFill className="text-yellow-500" size={18} />
                    <h1 className="text-sm font-semibold">Top Product</h1>
                </div>
                <div className="flex items-center gap-2 text-xs group text-blue-500">
                    <h1>View All</h1>
                    <RiArrowRightLongLine className="group-hover:translate-x-1.5 transition-all duration-300" size={18} />
                </div>
            </div>
            {
                data.map((elem, index) => {
                    const percentage = ((elem.price) / total) * 100
                    return <div key={index} className="flex items-center justify-between my-2">
                        <div className="flex items-center gap-4">
                            <div className="text-sm">{index}</div>
                            <div className="flex items-center gap-2">
                                <div className="rounded-md w-8 h-8 flex items-center justify-center bg-blue-500/10 text-blue-500">
                                    <RiBox3Line size={20} />
                                </div>
                                <div className="">
                                    <div className="flex items-center justify-between gap-5">
                                        <h1 className="text-xs font-semibold">{elem.name}</h1>
                                        <h1 className="text-[10px] text-gray-400">Rs. {elem.price}</h1>
                                    </div>
                                    <div className="bg-gray-700 rounded-full w-57 h-1.5 mt-0.5 overflow-hidden">
                                        <div style={{ width: `${percentage}%` }} className="w-full h-full bg-blue-500 transition-all duration-500" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="text-xs text-gray-400">
                            {(percentage).toFixed(2)}%
                        </div>
                    </div>
                })
            }
        </div>
    )
}