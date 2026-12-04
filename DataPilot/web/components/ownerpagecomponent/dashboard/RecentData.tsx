import BusinessInfo from "./BusinessInfo";
import RecentActivity from "./RecentActivity";
import RecentReport from "./RecentReport";

export default function RecentData() {
    return (
        <div className="flex gap-3 px-4 py-3 bg-[#0B1224]">
            <RecentActivity />
            <RecentReport />
            <BusinessInfo />
        </div>
    )
}