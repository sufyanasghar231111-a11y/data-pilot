import api from "@/libs/axios"

export const getAllbusinessApi = () => {
    return api.get('/owner/get-business')
}

export const createSingleBusinessApi = (data: { name: string; description: string; industry: string }) => {
    return api.post('/owner/create-business', data)
}

export const getSingleBusinessApi = (id: string) => {
    return api.get(`/owner/single-business/${id}`)
}

export const getBusinessStatApi = () => {
    return api.get('/owner/all-business-detail')
}

export const updateBusinessApi = (id: string, data: { name: string; description: string; industry: string; }) => {
    return api.patch(`/owner/update-business-detail/${id}`, data)
}