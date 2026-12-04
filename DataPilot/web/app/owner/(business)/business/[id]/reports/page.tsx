import RecentReport from "@/components/ownerpagecomponent/reports/RecentReport";
import ReportHeader from "@/components/ownerpagecomponent/reports/ReportHeader";
import ReportStat from "@/components/ownerpagecomponent/reports/ReportStat";
import SalesAndQuickAction from "@/components/ownerpagecomponent/reports/Sales&Quick";

export default function Reports(){
    return (
        <div className="w-full h-full">
            <ReportHeader />
            <ReportStat />
            <SalesAndQuickAction />
            <RecentReport />
        </div>
    )
}