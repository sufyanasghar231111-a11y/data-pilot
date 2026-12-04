import AllBusinessDetail from "@/components/analystComponent/allbusiness/allbusiness/AllBusinessDetail";
import AllBusinessHeader from "@/components/analystComponent/allbusiness/allbusiness/AllBusinessHeader";
import BusinessFilter from "@/components/analystComponent/allbusiness/allbusiness/BusinessFilter";
import BusinessStat from "@/components/analystComponent/allbusiness/allbusiness/BusinessStat";

export default function Business() {
    return (
        <div className="w-full h-full">
            <AllBusinessHeader />
            <BusinessStat />
            <BusinessFilter />
            <AllBusinessDetail />
        </div>
    )
}