"use client"
import { updatePreferenceApi, updateProfileApi } from "@/services/frontend/settingApi";
import { tryCatch } from "@/utils/tryCatch";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { useAuth } from "./authContext";
import { downloadReportApi, viewReportApi } from "@/services/frontend/reportApi";

type UpdateType = {
    username: string,
    email: string
}

type SettingProviderType = {
    updateProfile: UpdateType;
    handleChange: (e: { target: { name: string; value: string; }; }) => void;
    UpdateProfile: () => void;
    setRemovePfp: React.Dispatch<React.SetStateAction<boolean>>;
    pfp: File | null
    setPfp: React.Dispatch<React.SetStateAction<File | null>>;
    preview: string | null
    setPreview: React.Dispatch<React.SetStateAction<string | null>>;
}

type PreferenceType = {
    timeZone: string,
    dateFormat: string
}

type PreferenceProviderType = {
    preference: PreferenceType;
    handleChangePreference: (e: { target: { name: string; value: string; }; }) => void;
    UpdatePreference: () => void;
    downloadReport: (reportId: string, format: string, name: string) => void;
    viewReport: (reportId: string, format: string, name: string) => void;
    loadingGenerateReport: string | null;
    loadingView: boolean
    reportId: string | null
    setReportId: React.Dispatch<React.SetStateAction<string | null>>;
}

export const SettingProvider = createContext<SettingProviderType | null>(null)
export const PreferenceProvider = createContext<PreferenceProviderType | null>(null)
export default function OwnerSettingContext({ children }: { children: ReactNode }) {

    const { setUser } = useAuth()
    const [updateProfile, setUpdateProfile] = useState<UpdateType>({
        username: '',
        email: ''
    })
    const [pfp, setPfp] = useState<File | null>(null)
    const [preview, setPreview] = useState<string | null>(null)

    const [removePfp, setRemovePfp] = useState(false)
    const [preference, setPreference] = useState({
        timeZone: '',
        dateFormat: ''
    })
    const { user, initialization } = useAuth()
    const [loadingGenerateReport, setLoadingGenerateReport] = useState<string | null>(null)
    const [loadingView, setLoadingView] = useState(false)
    const [reportId, setReportId] = useState<string | null>(null)

    function handleChange(e: { target: { name: string; value: string; }; }) {
        setUpdateProfile((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    function handleChangePreference(e: { target: { name: string; value: string; }; }) {
        setPreference((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    async function UpdateProfile() {

        const formData = new FormData()
        if (pfp) {
            formData.append('pfp', pfp)
        }
        formData.append('username', updateProfile.username)
        formData.append('email', updateProfile.email)
        formData.append('removePfp', String(removePfp))

        const [res, error] = await tryCatch(updateProfileApi(formData))

        if (error) {
            console.log(error);
        }

        initialization()

        setUser((prev) => {
            if (!prev) return prev
            return {
                ...prev,
                username: res?.data.updateProfile.username ?? prev.username,
                email: res?.data.updateProfile.email ?? prev.email,
                pfp: res?.data.updateProfile.pfp ?? prev.pfp
            }
        })

        setPreview(null)

    }

    useEffect(() => {
        if (user) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setUpdateProfile({
                email: user.email,
                username: user.username
            })
        }
    }, [user])

    async function UpdatePreference() {
        const [res, error] = await tryCatch(updatePreferenceApi({
            timeZone: preference.timeZone,
            dateFormat: preference.dateFormat
        }))

        if (error) {
            console.log(error);
            return
        }

        setUser((prev) => {
            if (!prev) return prev

            return {
                ...prev,
                timeZone: res?.data.updatePerference.timeZone,
                dateFormat: res?.data.updatePerference.dateFormat,
            }
        })

    }

    useEffect(() => {
        if (user) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setPreference({
                timeZone: user.timeZone,
                dateFormat: user.dateFormat
            })
        }
    }, [user])

    async function downloadReport(reportId: string, format: string, name: string) {
        if (!reportId) return
        setLoadingGenerateReport(reportId)

        const [res, error] = await tryCatch(downloadReportApi(reportId))

        if (error) {
            console.log(error)
        }

        const url = window.URL.createObjectURL(res?.data)

        const a = document.createElement('a')
        a.href = url

        if (format === 'PDF') {
            a.download = `${name}.pdf`
        }
        else {
            a.download = `${name}.csv`
        }

        document.body.appendChild(a)
        a.click()
        a.remove()

        window.URL.revokeObjectURL(url)

        setLoadingGenerateReport(null)
    }

    async function viewReport(reportId: string, format: string, name: string) {
        setLoadingView(true)
        const [res, error] = await tryCatch(viewReportApi(reportId))

        if (error) {
            console.log(error);
        }

        setLoadingView(false)

        window.open(res?.data.data.signedUrl, '_blank')

    }

    return (
        <SettingProvider.Provider value={{ handleChange, updateProfile, UpdateProfile, setRemovePfp, pfp, setPfp, preview, setPreview }}>
            <PreferenceProvider.Provider value={{ preference, handleChangePreference, UpdatePreference, downloadReport, loadingGenerateReport, viewReport, loadingView, reportId, setReportId }}>
                {children}
            </PreferenceProvider.Provider>
        </SettingProvider.Provider>
    )
}

export function useSetting() {
    const context = useContext(SettingProvider)

    if (!context) {
        throw new Error('SettingProvider is must inside useSetting')
    }
    return context
}

export function usePreference() {
    const context = useContext(PreferenceProvider)

    if (!context) {
        throw new Error('PreferenceProvider is must inside usePreference')
    }
    return context
}