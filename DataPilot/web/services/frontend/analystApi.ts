import api from "@/libs/axios"

export const getMyBusinessApi = () => {
    return api.get('/analyst/get-business')
}