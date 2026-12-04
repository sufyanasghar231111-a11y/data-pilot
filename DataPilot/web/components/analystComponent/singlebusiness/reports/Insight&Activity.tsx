import QuickInsight from "./QuickInsight";
import RecentActivity from "./RecentActivity";

export default function InsightAndActivity() {
    return (
        <div className="flex gap-3 pb-3 px-4 bg-[#0B1224]">
            <QuickInsight />
            <RecentActivity />
        </div>
    )
}