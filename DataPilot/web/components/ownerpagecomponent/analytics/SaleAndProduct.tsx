import AnalyticProduct from "./AnalyticProduct";
import AnalyticSale from "./AnalyticSale";

export default function SaleAndProduct() {
    return (
        <div className="flex gap-3 px-3 py-1 pb-4 bg-[#0B1224] ">
            <AnalyticProduct />
            <AnalyticSale />
        </div>
    )
}