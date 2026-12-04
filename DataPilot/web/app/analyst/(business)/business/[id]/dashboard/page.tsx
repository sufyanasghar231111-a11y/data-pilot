import CustomTab from "@/components/analystComponent/singlebusiness/dashboard/CustomTab";
import DashBoardHeader from "@/components/analystComponent/singlebusiness/dashboard/DashboardHeader";
import DashBoardStat from "@/components/analystComponent/singlebusiness/dashboard/DashBoardStat";
import TrendAndCategory from "@/components/analystComponent/singlebusiness/dashboard/Trend&Category";

export default function DashBoard() {
    return (
        <div className="w-full h-full">
            <DashBoardHeader />
            <CustomTab />
            <DashBoardStat />
            <TrendAndCategory />
            
        </div>
    )
}