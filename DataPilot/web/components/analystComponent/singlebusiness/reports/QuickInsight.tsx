import {
    RiLightbulbFill,
    RiLineChartLine,
    RiShoppingCartFill,
    RiBox3Fill,
} from "@remixicon/react";
import type { ReactNode } from "react";

type Insight = {
    icon: ReactNode;
    iconBg: string;
    title: string;
    subtitle: string;
    accent?: string;
};

const insights: Insight[] = [
    {
        icon: <RiLineChartLine size={22} className="text-purple-400" />,
        iconBg: "bg-purple-500/10",
        title: "+18.5%",
        subtitle: "Revenue Growth",
        accent: "vs previous month",
    },
    {
        icon: <RiShoppingCartFill size={22} className="text-green-400" />,
        iconBg: "bg-green-500/10",
        title: "1,240",
        subtitle: "Total Orders",
        accent: "this month",
    },
    {
        icon: <RiBox3Fill size={22} className="text-blue-400" />,
        iconBg: "bg-blue-500/10",
        title: "Top Product",
        subtitle: "Wireless Headphones",
        accent: "34.2% of sales",
    },
];

export default function QuickInsight() {
    return (
        <div className="w-[60%] card px-3 py-2 rounded-md">
            <div className="flex items-center gap-3">
                <RiLightbulbFill size={20} className="text-yellow-500" />
                <h1 className="text-sm font-semibold">Quick Insights</h1>
            </div>

            <div className="flex gap-3 py-3">
                {insights.map((item) => (
                    <div
                        key={item.subtitle}
                        className="flex flex-1  gap-3 bg-[#152446] px-3 py-3.5 rounded-md"
                    >
                        <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${item.iconBg}`}
                        >
                            {item.icon}
                        </div>
                        <div className="min-w-0">
                            <p className="text-lg font-bold leading-tight truncate">
                                {item.title}
                            </p>
                            <p className="text-xs font-medium truncate">
                                {item.subtitle}
                            </p>
                            {item.accent && (
                                <p className="text-[11px] text-gray-400 truncate">
                                    {item.accent}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}