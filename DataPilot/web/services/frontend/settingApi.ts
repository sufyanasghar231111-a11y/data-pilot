import api from "@/libs/axios"

export const updateProfileApi = (data: FormData) => {
    return api.patch(`/auth/profile-update`, data)
}

export const updatePreferenceApi = (data: { timeZone: string; dateFormat: string }) => {
    return api.patch('/auth/update-perference', data)
}

export const getImageApi = () => {
    return api.get('/auth/get-image')
}