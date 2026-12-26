import Bottom from "./business-analytic/Bottom";
import BusinessAnalyticStat from "./business-analytic/BusinessAnalyticStat";
import TrendAndCategory from "./business-analytic/Trend&Category";

export default function BusinessAnalytic() {
    return (
        <div className="w-full">
            <BusinessAnalyticStat />
            <TrendAndCategory />
            <Bottom />
        </div>
    )
}