import AllBusinessDetail from "@/components/ownerpagecomponent/AllBusinesscomponent/AllBusinessDetail";
import BusinessHeader from "@/components/ownerpagecomponent/AllBusinesscomponent/BusinessHeader";
import BusinessStat from "@/components/ownerpagecomponent/AllBusinesscomponent/BusinessStat";

export default function Business() {
    return (
        <div className="w-full h-full">
            <BusinessHeader />
            <BusinessStat />
            <AllBusinessDetail />
        </div>
    )
}