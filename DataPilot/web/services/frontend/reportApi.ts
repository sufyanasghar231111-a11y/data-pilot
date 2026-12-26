import api from "@/libs/axios"

export const getReportApi = (businessId: string, page: number, reportType:string, reportFormat:string) => {
    return api.get(`/reports/get-report/${businessId}`, {
        params: {
            page: page,
            reportType:reportType,
            reportFormat:reportFormat
        }
    })
}

export const generateReportApi = (businessId: string, reportName: string, reportType: string, format: string) => {
    return api.post(`/reports/generate-report/${businessId}`, { reportName, reportType, format })
}

export const reportStatusApi = (reportId: string) => {
    return api.get(`/reports/report-status/${reportId}`)
}

export const downloadReportApi = (reportId: string) => {
    return api.get(`/reports/download-report/${reportId}`, {
        responseType: 'blob'
    })
}

export const deleteReportApi = (reportId: string) => {
    return api.delete(`/reports/delete-report/${reportId}`)
}

export const viewReportApi = (reportId: string) => {
    return api.get(`/reports/report-view/${reportId}`)
}
