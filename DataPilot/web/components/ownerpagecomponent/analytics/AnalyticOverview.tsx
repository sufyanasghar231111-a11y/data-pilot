import AnalyticCategory from "./AnalyticCategory";
import RevenueOrder from "./Revenue&Order";

export default function AnalyticOverview() {
    return (
        <div className="flex px-4 py-2 gap-3">
            <RevenueOrder />
            <AnalyticCategory />
        </div>
    )
}