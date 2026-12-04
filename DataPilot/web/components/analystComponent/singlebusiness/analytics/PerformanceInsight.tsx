import BusinessInsight from "./BusinessInsight";
import TopPerformingProduct from "./TopPerformingProduct";

export default function PerformanceInsight(){
    return (
        <div className="flex gap-3 px-4 py-1 pb-3 bg-[#0B1224]">
            <TopPerformingProduct />
            <BusinessInsight />
        </div>
    )
}