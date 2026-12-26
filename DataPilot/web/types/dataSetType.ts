
export type OnlyDataSet = {
        id: string
        fileName: string
        originalFilePath: string
        processFilePath: string | null
        fileSize: number | null
        status: "PENDING" | "COMPLETED" | "FAILED" | "PROCESSING"
        errormessage: string | null
        totalRows: number
        processRows: number
        removeDuplicates: number
        createdAt: string
        completedAt: string | null
        updatedAt: string
        business: {
            id: string
            name: string
            industry: string
        }
        user: {
            id: string
            email: string
            username: string
            pfp: string | null
            role: 'BUSINESS_OWNER' | 'BUSINESS_ANALYST'
        }
}

export type GetDataSet = {
    getDataSet: OnlyDataSet[]
    totalDataSet: number
    completeDataSet: number
    processDataSet: number
    failedDataSet: number
    percentageOfTotal: number
    percentageOfComplete: number
    percentageOfProcess: number
    percentageOfFailed: number
    hasMore: boolean
}

import {
    RiTimeLine,
    RiLoader4Line,
    RiCheckboxCircleLine,
    RiErrorWarningLine
} from '@remixicon/react';

type ReportStatus = "PENDING" | "COMPLETED" | "FAILED" | "PROCESSING";

export const statusConfig: Record<
    ReportStatus,
    { label: string; badge: string; icon: typeof RiTimeLine; iconColor: string }
> = {
    PENDING: {
        label: "Pending",
        badge: "bg-amber-500/15 text-amber-300 border-amber-500/30",
        icon: RiTimeLine,
        iconColor: "text-amber-400"
    },
    PROCESSING: {
        label: "Processing",
        badge: "bg-blue-500/15 text-blue-300 border-blue-500/30",
        icon: RiLoader4Line,
        iconColor: "text-blue-400"
    },
    COMPLETED: {
        label: "Completed",
        badge: "bg-green-500/15 text-green-300 border-green-500/30",
        icon: RiCheckboxCircleLine,
        iconColor: "text-green-400"
    },
    FAILED: {
        label: "Failed",
        badge: "bg-red-500/15 text-red-300 border-red-500/30",
        icon: RiErrorWarningLine,
        iconColor: "text-red-400"
    }
};