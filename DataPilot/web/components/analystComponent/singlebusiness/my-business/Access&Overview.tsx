import BusinessAccess from "./BusinessAccess";
import DataSetOverview from "./DatasetOverview";

export default function AccessAndOverview() {
    return (
        <div className="flex gap-3 px-4 pb-4 bg-[#0B1224]">
            <BusinessAccess />
            <DataSetOverview />
        </div>
    )
}