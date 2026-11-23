import Activity from "@/components/ownerpagecomponent/AllBusinesscomponent/analytics/Activity";
import AnalyticsHeader from "@/components/ownerpagecomponent/AllBusinesscomponent/analytics/AnalyticHeader";
import AnalyticStat from "@/components/ownerpagecomponent/AllBusinesscomponent/analytics/AnalyticsStat";
import Overview from "@/components/ownerpagecomponent/AllBusinesscomponent/analytics/Overview";

export default function Analytics() {
    return (
        <div>
            <AnalyticsHeader />
            <AnalyticStat />
            <Overview />
            <Activity />
        </div>
    )
}