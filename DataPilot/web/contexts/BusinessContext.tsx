"use client"
import { createSingleBusinessApi, getAllbusinessApi, getBusinessStatApi, singleBusinessStat } from "@/services/frontend/businessApi";
import { tryCatch } from "@/utils/tryCatch";
import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from "react";
import { useAuth } from "./authContext";
import { BusinessStatus } from "@/app/generated/prisma/enums";
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook";
import { setBusinessCreateModal } from "@/store/slice/businessSlice";

type BusinessMember = {
    id: string,
    role: string,
    user: {
        id: string,
        username: string,
        email: string,
        pfp: string,
    }
}

export type AllBusiness = {
    id: string,
    name: string,
    description: string,
    industry: | "RETAIL" | "E_COMMERCE" | "TECHNOLOGY" | "HEALTHCARE" | "FINANCE" | "EDUCATION" | "MANUFACTURING" | "FOOD_AND_BEVERAGE" | "Other",
    createdAt: string,
    updatedAt: string,
    status: BusinessStatus | null,
    owner: {
        id: string,
        username: string,
        email: string,
        pfp: string,
    },
    business: BusinessMember[]
}

type BusinessStat = {
    totalBusiness: number,
    activeBusiness: number,
    inactiveBusiness: number,
    suspendedBusiness: number,
    totalAnalyst: number,
    newTotal: number,
    newActive: number,
    newInActive: number,
    newSuspended: number,
    newAnalyst: number
}

type InputField = {
    name: string;
    description: string,
    industry: string;
}

type BusinessType = {
    getBusiness: AllBusiness[];
    CreateBusiness: (e: { preventDefault: () => void; }) => void;
    businessStat: BusinessStat
    toggle: null | string
    setToggle: React.Dispatch<React.SetStateAction<null | string>>
    handleChangeBusiness: (e: { target: { name: string; value: string; }; }) => void;
    businessCreate: InputField;
    setBusiness: React.Dispatch<React.SetStateAction<AllBusiness[]>>
}

type SingleStat = {
    totalMember: number,
    memberPercentage: number,
    totalReport: number,
    reportPercentage: number,
    totalDataSet: number,
    datasetPercentage: number,
    statusActive: number,
    statusInActive: number,
    statusSuspended: number,
    newThisMonthTeam: number,
    newThisMonthDataSet: number,
    newThisMonthReport: number
}

type UpdateType = {
    updateBusiness: InputField;
    handleChangeUpdate: (e: { target: { name: string; value: string; }; }) => void;
    stat: SingleStat,
    setStat: React.Dispatch<React.SetStateAction<SingleStat>>
}

export const businessProvider = createContext<BusinessType | null>(null)
export const updateProvider = createContext<UpdateType | null>(null)

export default function BusinessContext({ children }: { children: ReactNode }) {
    const [getBusiness, setBusiness] = useState<AllBusiness[]>([])
    const { authReady, user } = useAuth()

    const [businessStat, setBusinessStat] = useState<BusinessStat>({
        totalBusiness: 0,
        activeBusiness: 0,
        inactiveBusiness: 0,
        suspendedBusiness: 0,
        totalAnalyst: 0,
        newTotal: 0,
        newActive: 0,
        newInActive: 0,
        newSuspended: 0,
        newAnalyst: 0
    })

    const [toggle, setToggle] = useState<null | string>(null)
    const dispatch = useAppDispatch()
    const [businessCreate, setBusinessCreate] = useState<InputField>({
        name: '',
        description: '',
        industry: ''
    })

    const [updateBusiness, setUpdateBusiness] = useState({
        name: '',
        description: '',
        industry: ''
    })

    const [stat, setStat] = useState<SingleStat>({
        totalMember: 0,
        memberPercentage: 0,
        totalReport: 0,
        reportPercentage: 0,
        totalDataSet: 0,
        datasetPercentage: 0,
        statusActive: 0,
        statusInActive: 0,
        statusSuspended: 0,
        newThisMonthTeam: 0,
        newThisMonthDataSet: 0,
        newThisMonthReport: 0

    })


    function handleChangeBusiness(e: { target: { name: string; value: string; }; }) {
        setBusinessCreate((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }
    const { singleBusiness } = useAppSelector((state) => state.singleBusiness)


    async function GetAllBusiness() {
        const [res, error] = await tryCatch(getAllbusinessApi())

        if (error) {
            console.log(error);
            return
        }

        setBusiness(res?.data.getBusiness)
    }

    useEffect(() => {
        if (user?.role !== 'BUSINESS_OWNER' || !authReady) return
        // eslint-disable-next-line react-hooks/set-state-in-effect
        GetAllBusiness()
    }, [authReady, user?.role])

    async function CreateBusiness(e: { preventDefault: () => void; }) {
        e.preventDefault()
        const [res, error] = await tryCatch(createSingleBusinessApi({
            name: businessCreate.name,
            description: businessCreate.description,
            industry: businessCreate.industry
        }))

        if (error) {
            console.log(error);
            return
        }

        setBusiness((prev) => [
            res?.data.createBusiness,
            ...prev,
        ])

        dispatch(setBusinessCreateModal(false))

    }

    async function GetAllBusinessStat() {
        const [res, error] = await tryCatch(getBusinessStatApi())

        if (error) {
            console.log(error);
        }

        setBusinessStat({
            totalBusiness: res?.data.totalBusiness,
            activeBusiness: res?.data.activeBusiness,
            inactiveBusiness: res?.data.inactiveBusiness,
            suspendedBusiness: res?.data.suspendedBusiness,
            totalAnalyst: res?.data.totalAnalyst,
            newTotal: res?.data.newTotal,
            newActive: res?.data.newActive,
            newInActive: res?.data.newInActive,
            newSuspended: res?.data.newSuspended,
            newAnalyst: res?.data.newAnalyst
        })

    }

    useEffect(() => {
        if (!authReady || user?.role !== 'BUSINESS_OWNER') return
        // eslint-disable-next-line react-hooks/set-state-in-effect
        GetAllBusinessStat()
    }, [authReady, user?.role])

    function handleChangeUpdate(e: { target: { name: string; value: string; }; }) {
        setUpdateBusiness((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    useEffect(() => {
        if (!singleBusiness) return
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUpdateBusiness({
            name: singleBusiness?.name ?? '',
            description: singleBusiness?.description ?? '',
            industry: singleBusiness?.industry ?? ''
        })
    }, [singleBusiness])

    const SingleBusinessStat = useCallback(async () => {
        const [res, error] = await tryCatch(singleBusinessStat(String(singleBusiness?.id)))

        if (error) {
            console.log(error);
            return
        }

        setStat({
            totalMember: res?.data.totalMember,
            memberPercentage: res?.data.memberPercentage,
            totalReport: res?.data.totalReport,
            reportPercentage: res?.data.reportPercentage,
            totalDataSet: res?.data.totalDataSet,
            datasetPercentage: res?.data.datasetPercentage,
            statusActive: res?.data.statusActive,
            statusInActive: res?.data.statusInActive,
            statusSuspended: res?.data.statusSuspended,
            newThisMonthTeam: res?.data.newThisMonthTeam,
            newThisMonthDataSet: res?.data.newThisMonthDataSet,
            newThisMonthReport: res?.data.newThisMonthReport
        })
    }, [singleBusiness?.id])

    useEffect(() => {
        if (!authReady) return
        // eslint-disable-next-line react-hooks/set-state-in-effect
        SingleBusinessStat()
    }, [SingleBusinessStat, authReady])


    return (
        <businessProvider.Provider value={{ getBusiness, CreateBusiness, businessStat, toggle, setToggle, handleChangeBusiness, businessCreate, setBusiness }}>
            <updateProvider.Provider value={{ updateBusiness, handleChangeUpdate, stat, setStat }}>
                {children}
            </updateProvider.Provider>
        </businessProvider.Provider>
    )
}

export function useBusiness() {
    const context = useContext(businessProvider)
    if (!context) {
        throw new Error('businessProvider must inside useBusiness')
    }

    return context
}

export function useUpdateBusiness() {
    const context = useContext(updateProvider)
    if (!context) {
        throw new Error('updateProvider must inside useUpdateBusiness')
    }

    return context
}