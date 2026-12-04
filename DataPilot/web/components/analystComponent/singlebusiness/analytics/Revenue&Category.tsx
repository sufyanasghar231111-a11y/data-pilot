import RevenueOverTime from "./RevenueOverTime"
import SalesByCategory from "./SalesByCategory"

export default function RevenueAndCategory() {
    return (
        <div className="flex gap-3 px-4 py-1">
            <RevenueOverTime />
            <SalesByCategory />
        </div>
    )
}