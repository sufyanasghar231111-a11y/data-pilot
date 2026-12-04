import AnalyticHeader from "@/components/ownerpagecomponent/analytics/AnalyticHeader";
import AnalyticOverview from "@/components/ownerpagecomponent/analytics/AnalyticOverview";
import AnalyticsStat from "@/components/ownerpagecomponent/analytics/AnalyticStat";
import SaleAndProduct from "@/components/ownerpagecomponent/analytics/SaleAndProduct";

export default function Analytics() {
    return (
        <div>
            <AnalyticHeader />
            <AnalyticsStat />
            <AnalyticOverview />
            <SaleAndProduct />
        </div>
    )
}