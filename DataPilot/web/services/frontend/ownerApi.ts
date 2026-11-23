import api, { tokenRotation } from "@/libs/axios"

export const inviteAnalyst = (businessId: string, data: { email: string }) => {
    return api.post(`/analyst/add-analyst/${businessId}`, data)
}

export const registerAnalystApi = (token: string, data: { username: string, email: string, password: string }) => {
    return tokenRotation.post(`/analyst/create-analyst/${token}`, data)
}
