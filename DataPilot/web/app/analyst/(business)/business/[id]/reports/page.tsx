import AllReportDetail from "@/components/analystComponent/singlebusiness/reports/AllReportDetail";
import InsightAndActivity from "@/components/analystComponent/singlebusiness/reports/Insight&Activity";
import ReportFilter from "@/components/analystComponent/singlebusiness/reports/ReportFilter";
import ReportHeader from "@/components/analystComponent/singlebusiness/reports/ReportsHeader";
import ReportStat from "@/components/analystComponent/singlebusiness/reports/ReportStat";

export default function Reports() {
    return (
        <div className='w-full h-full'>
            <ReportHeader />
            <ReportStat />
            <ReportFilter />
            <AllReportDetail />
            <InsightAndActivity />
        </div>
    )
}