import { RiArrowUpLine, RiTrophyFill } from "@remixicon/react";

export default function TopPerformingProduct() {
    const products = [
        {
            name: "Wireless Headphones",
            unitsSold: 800,
            revenue: "Rs. 280,000",
            growth: "10.2%",
        },
        {
            name: "Wireless Headphones",
            unitsSold: 800,
            revenue: "Rs. 280,000",
            growth: "10.2%",
        },
        {
            name: "Wireless Headphones",
            unitsSold: 800,
            revenue: "Rs. 280,000",
            growth: "10.2%",
        },
        {
            name: "Wireless Headphones",
            unitsSold: 800,
            revenue: "Rs. 280,000",
            growth: "10.2%",
        },
    ];

    return (
        <div className="w-[60%] card px-4 py-2 rounded-md">
            <div className="flex items-center gap-2 text-sm font-semibold">
                <RiTrophyFill size={19} className="text-blue-400" />
                <h1>Top Performing Products</h1>
            </div>

            <div className="grid grid-cols-[2fr_1fr_1.5fr_1fr] items-center gap-3 mt-4 px-3 py-2 text-xs font-medium text-gray-400 border-b border-gray-700/60">
                <div>Product</div>
                <div>Units Sold</div>
                <div>Revenue</div>
                <div>Growth</div>
            </div>

            <div>
                {products.map((product, index) => (
                    <div
                        key={index}
                        className="grid grid-cols-[2fr_1fr_1.5fr_1fr] items-center gap-3 px-3 py-2 text-sm border-b border-gray-700/40 last:border-0"
                    >
                        <div className="font-medium text-gray-200">
                            {product.name}
                        </div>

                        <div className="text-gray-300">
                            {product.unitsSold}
                        </div>

                        <div className="text-gray-300">
                            {product.revenue}
                        </div>

                        <div className="flex items-center gap-1 text-emerald-400 font-medium">
                            <RiArrowUpLine size={15} />
                            <span>{product.growth}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}