import BusinessDetail from "@/components/ownerpagecomponent/my-business/BusinessDetail";
import BusinessHeader from "@/components/ownerpagecomponent/my-business/BusinessHeader";
import UploadAndTeam from "@/components/ownerpagecomponent/my-business/UploadAndTeam";
import OwnerNav from "@/components/ownerpagecomponent/OwnerNav";

export default function MyBusiness() {
    return (
        <div className="w-full h-full">
            <BusinessHeader />
            <BusinessDetail />
            <UploadAndTeam />
        </div>
    )
}