"use client"
import { useAppDispatch } from "@/hooks/reduxHook";
import { inviteAnalyst } from "@/services/frontend/ownerApi";
import { setAddAnalyst } from "@/store/slice/businessSlice";
import { tryCatch } from "@/utils/tryCatch";
import { createContext, ReactNode, useContext, useState } from "react";


type InputFieldType = {
    username: string,
    email: string,
    password: string
}

type AnalystProvider = {
    SendInvite: (id: string) => void
    setEmail: React.Dispatch<React.SetStateAction<string>>
    email: string;
    registerAnalyst: InputFieldType;
    handleAnalyst: (e: { target: { name: string; value: string; }; }) => void;
}

export const analystProvider = createContext<AnalystProvider | null>(null)
export default function AnalystContext({ children }: { children: ReactNode }) {
    const [email, setEmail] = useState('')
    const dispatch = useAppDispatch()

    const [registerAnalyst, setRegisterAnalyst] = useState<InputFieldType>({
        username: '',
        email: '',
        password: ''
    })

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



    return (
        <analystProvider.Provider value={{ SendInvite, setEmail, email, handleAnalyst, registerAnalyst }}>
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