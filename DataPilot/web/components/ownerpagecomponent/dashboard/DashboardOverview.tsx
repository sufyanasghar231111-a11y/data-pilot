import BusinessStatus from "./BusinessStatus";
import RevenueUserOverview from "./RevenueUserOverview";

export default function DashboardOverview() {
    return (
        <div className="px-4 flex gap-3">
            <RevenueUserOverview />
            <BusinessStatus />
        </div>
    )
}