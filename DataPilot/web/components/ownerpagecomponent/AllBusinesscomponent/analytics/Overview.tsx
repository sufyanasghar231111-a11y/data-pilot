import AnalyticsByBusiness from "./AnalyticsByBusiness";
import Revenue from "./Revenue";

export default function Overview() {
    return (
        <div className="px-5 pb-2 flex gap-2">
            <Revenue />
            <AnalyticsByBusiness />
        </div>
    )
}