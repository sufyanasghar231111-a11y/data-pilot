
import { RevenueReports, TeamReportData } from "@/types/reportType"
import TeamReportCSV from "./TeamReportCSV"
import RevenueCSV from "./RevenueCSV";

export function CSVGenerate(teamReport: TeamReportData | null, revenueReport: RevenueReports | null, reportType: string) {

    switch (reportType) {
        case 'TEAM':
            return TeamReportCSV(teamReport)

        case 'REVEUNE':
            return RevenueCSV(revenueReport)

        default:
            throw new Error("Invalid report type")
    }

}