import RecentAnalyticReport from "./RecentAnalyticReport";
import TopGrowth from "./TopGrowth";

export default function Activity() {
    return (
        <div className="px-5 pb-2 flex gap-2 bg-[#0B1224]">
            <RecentAnalyticReport />
            <TopGrowth />
        </div>
    )
}