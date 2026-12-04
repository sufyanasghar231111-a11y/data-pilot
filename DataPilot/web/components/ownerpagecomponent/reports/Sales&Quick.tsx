import QuickAction from "./QuickAction";
import SalesOverview from "./SalesOverview";

export default function SalesAndQuickAction() {
    return (
        <div className="flex gap-3 px-4">
            <SalesOverview />
            <QuickAction />
        </div>
    )
}