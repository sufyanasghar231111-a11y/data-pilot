import AnalyticHeader from "@/components/analystComponent/singlebusiness/analytics/AnalyticHeader";
import AnalyticStat from "@/components/analystComponent/singlebusiness/analytics/AnalyticStat";
import PerformanceInsight from "@/components/analystComponent/singlebusiness/analytics/PerformanceInsight";
import RevenueAndCategory from "@/components/analystComponent/singlebusiness/analytics/Revenue&Category";

export default function Analytics() {
    return (
        <div className="w-full h-full">
            <AnalyticHeader />
            <AnalyticStat />
            <RevenueAndCategory />
            <PerformanceInsight />
        </div>
    )
}