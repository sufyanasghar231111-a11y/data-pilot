import Category from "./Category";
import RevenueTrend from "./RevenueTrend";

export default function TrendAndCategory() {
    return (
        <div className="px-4 flex gap-3 pb-3 pt-1 bg-[#0B1224]">
            <RevenueTrend />
            <Category />
        </div>
    )
}