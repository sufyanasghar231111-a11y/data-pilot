import AccessAndOverview from "@/components/analystComponent/singlebusiness/my-business/Access&Overview";
import BusinessDetail from "@/components/analystComponent/singlebusiness/my-business/BusinessDetail";
import MyBusinessHeader from "@/components/analystComponent/singlebusiness/my-business/MyBusinessHeader";

export default function MyBusiness() {
    return (
        <div className="w-full h-full">
            <MyBusinessHeader />
            <BusinessDetail />
            <AccessAndOverview />
        </div>
    )
}