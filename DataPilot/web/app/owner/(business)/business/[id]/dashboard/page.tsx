import DashBoardHeader from "@/components/ownerpagecomponent/dashboard/DashBoardHeader";
import DashboardOverview from "@/components/ownerpagecomponent/dashboard/DashboardOverview";
import DashBoardStat from "@/components/ownerpagecomponent/dashboard/dashBoardStat";
import RecentData from "@/components/ownerpagecomponent/dashboard/RecentData";
import OwnerNav from "@/components/ownerpagecomponent/OwnerNav";

export default function DashBoard() {

    return (
        <div className="w-full  h-full">
            <DashBoardHeader />
            <DashBoardStat />
            <DashboardOverview />
            <RecentData />
        </div>
    )
}