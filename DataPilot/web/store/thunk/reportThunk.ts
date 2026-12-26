import { deleteReportApi, generateReportApi, getReportApi, reportStatusApi } from "@/services/frontend/reportApi";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const reportThunk = createAsyncThunk(
    '/reports/get-report',
    async ({ businessId, page, reportType, reportFormat }: { businessId: string, page: number, reportType: string, reportFormat: string }) => {
        const res = await getReportApi(businessId, page, reportType, reportFormat)
        return res.data
    }
)

export const generateReportThunk = createAsyncThunk(
    '/reports/generate-report',
    async ({ businessId, reportName, reportType, format }: { businessId: string, reportName: string, reportType: string, format: string }) => {
        const res = await generateReportApi(businessId, reportName, reportType, format)
        return res.data.generateReport
    }
)

export const reportStatusThunk = createAsyncThunk(
    '/report/report-status',
    async (reportId: string) => {
        const res = await reportStatusApi(reportId)
        return res.data.findReport
    }
)

export const deleteReportThunk = createAsyncThunk(
    '/report/delete-report',
    async (reportId: string) => {
        const res = await deleteReportApi(reportId)
        return res.data.deleteReport.id
    }
)