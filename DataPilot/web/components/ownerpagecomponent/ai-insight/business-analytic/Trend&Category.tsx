import SalesByCategory from "@/components/analystComponent/singlebusiness/analytics/SalesByCategory";
import RevenueTrend from "./RevenueTrend";

export default function TrendAndCategory() {
    return (
        <div className="flex gap-3 pt-1 pb-2">
            <RevenueTrend />
            <SalesByCategory />
        </div>
    )
}