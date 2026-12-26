import api from "@/libs/axios"

export const getDataSetApi = (businessId: string, page: number, status: string, startDate: string, endDate: string) => {
    return api.get(`/dataset/get-dataset/${businessId}`, {
        params: {
            page: page,
            status: status,
            startDate: startDate,
            endDate: endDate
        }
    })
}