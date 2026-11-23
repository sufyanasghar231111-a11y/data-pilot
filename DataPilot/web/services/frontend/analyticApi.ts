import api from "@/libs/axios"

export const analyticStatApi = () => {
    return api.get('/reports/report-stat')
}