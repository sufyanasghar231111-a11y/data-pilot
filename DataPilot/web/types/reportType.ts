import { Business, User } from "@/app/generated/prisma/client"

export interface GetReport {
    id: string
    reportName: string
    reportType: "SALES" | "REVENUE" | "TEAM"
    format: "CSV" | "PDF"
    fileUrl: string
    status: "COMPLETED" | "GENERATING" | "FAILED"
    createdAt: string
    downloadAt: string | null,
    reportSize: number,
    reportOwner: {
        id: string
        username: string
        email: string
        pfp: string | null
        role: "BUSINESS_OWNER" | "BUSINESS_ANALYST"
    }
    reportBusiness: {
        name: string
        description: string
        industry: string,
        id: string
    }

    reportDownload: {
        id: string
        reportId: string
        userId: string
        createdAt: string
    }[]
}

export type ReportType = {
    getReport: GetReport[],
    totalReport: number
    totalDownLoad: number
    totalComplete: number
    totalFailed: number
    totalPercentage: number
    totalCompletePercentage: number
    totalDownloadPercentage: number
    totalFailedReportPercentage: number,
    hasMore: boolean
}

export type TeamReportData = {
    business: {
        name: string,
        description: string | null,
        status: string
    } | null;
    user: {
        user: {
            username: string,
            email: string,
            role: string
        }
    }[],
    totalUser: number;
    invitation: number;
};

export type RevenueReports = {
    revenue: string
}[]


type ReportFormat = "PDF" | "CSV";

export const formatConfig: Record<ReportFormat, { label: string; badge: string }> = {
    PDF: {
        label: "PDF",
        badge: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    },
    CSV: {
        label: "CSV",
        badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    },
};
type ReportStatus = "GENERATING" | "COMPLETED" | "FAILED";

export const statusConfig: Record<ReportStatus, { label: string; badge: string }> = {
    GENERATING: {
        label: "Processing",
        badge: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    },
    COMPLETED: {
        label: "Completed",
        badge: "bg-green-500/15 text-green-300 border-green-500/30",
    },
    FAILED: {
        label: "Failed",
        badge: "bg-red-500/15 text-red-300 border-red-500/30",
    },
};