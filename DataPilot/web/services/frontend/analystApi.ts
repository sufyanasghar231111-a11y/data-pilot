import api from "@/libs/axios"

export const getMyBusinessApi = () => {
    return api.get('/analyst/get-business')
}

export const getTeamApi = (businessId: string, page: number, role: string) => {
    return api.get(`/teams/get-team/${businessId}`, {
        params: {
            page: page,
            role: role
        }
    })
}

export const deleteTeamApi = (businessId: string, id: string) => {
    return api.delete(`/teams/delete-team/${businessId}/${id}`)
}