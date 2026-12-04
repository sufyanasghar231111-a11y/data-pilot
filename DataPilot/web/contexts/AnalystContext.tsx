"use client"
import { useAppDispatch } from "@/hooks/reduxHook";
import { getMyBusinessApi } from "@/services/frontend/analystApi";
import { inviteAnalyst } from "@/services/frontend/ownerApi";
import { setAddAnalyst } from "@/store/slice/businessSlice";
import { tryCatch } from "@/utils/tryCatch";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { AllBusiness } from "./BusinessContext";
import { useAuth } from "./authContext";


type InputFieldType = {
    username: string,
    email: string,
    password: string
}

type AnalystBusiness = {
    business: AllBusiness
}

type AnalystProvider = {
    SendInvite: (id: string) => void
    setEmail: React.Dispatch<React.SetStateAction<string>>
    email: string;
    registerAnalyst: InputFieldType;
    handleAnalyst: (e: { target: { name: string; value: string; }; }) => void;
    analystBusiness: AnalystBusiness[]
}



export const analystProvider = createContext<AnalystProvider | null>(null)
export default function AnalystContext({ children }: { children: ReactNode }) {
    const [email, setEmail] = useState('')
    const [analystBusiness, setAnalystBusiness] = useState<AnalystBusiness[]>([])
    const dispatch = useAppDispatch()

    const [registerAnalyst, setRegisterAnalyst] = useState<InputFieldType>({
        username: '',
        email: '',
        password: ''
    })
    const { user, authReady } = useAuth()

    function handleAnalyst(e: { target: { name: string; value: string; }; }) {

        setRegisterAnalyst((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    async function SendInvite(id: string) {
        const [res, error] = await tryCatch(inviteAnalyst(id, { email: email }))

        if (error) {
            console.log(error);
        }

        dispatch(setAddAnalyst(false))
    }

    async function GetBusiness() {
        const [res, error] = await tryCatch(getMyBusinessApi())

        if (error) {
            console.log(error)
            return
        }
        setAnalystBusiness(res?.data.getBusiness)
    }

    useEffect(() => {
        if (user?.role !== 'BUSINESS_ANALYST' || !authReady) return

        // eslint-disable-next-line react-hooks/set-state-in-effect
        GetBusiness()
    }, [authReady, user?.role])

    return (
        <analystProvider.Provider value={{ SendInvite, setEmail, email, handleAnalyst, registerAnalyst, analystBusiness }}>
            {children}
        </analystProvider.Provider>
    )
}

export function useAnalyst() {
    const context = useContext(analystProvider)
    if (!context) {
        throw new Error('analystProvider must inside useAnalyst')
    }

    return context
}