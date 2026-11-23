import DashBoardHeader from "@/components/ownerpagecomponent/dashboard/DashBoardHeader";
import DashBoardStat from "@/components/ownerpagecomponent/dashboard/dashBoardStat";
import OwnerNav from "@/components/ownerpagecomponent/OwnerNav";

export default function DashBoard() {

    return (
        <div className="w-full  h-full">
            <OwnerNav />
            <DashBoardHeader />
            <DashBoardStat />
        </div>
    )
}