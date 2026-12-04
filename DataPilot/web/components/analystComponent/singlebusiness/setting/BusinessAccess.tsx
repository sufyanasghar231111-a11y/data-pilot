import AccessHistory from "./AccessHistory";
import BusinessInformation from "./BusinessInformation";
import PermissionOverview from "./PermissionOverview";

export default function BusinessAccess() {
    return (
        <div className="pt-1 pb-3">
            <div className="text-lg font-semibold pb-1 pt-1">Business Access – TechMart Store</div>
            <BusinessInformation />
            <div className="text-lg font-semibold pb-1 pt-3">Access History</div>
            <AccessHistory />
            <div className="text-lg font-semibold pb-1 pt-3">Permission Overview</div>
            <PermissionOverview />
        </div>
    )
}