"use client"
import { useAppDispatch } from "@/hooks/reduxHook";
import { setAccessToken } from "@/libs/tokenGeneration";
import { loginApi, logoutApi, otpVerifyApi, registerApi, tokenRotationApi } from "@/services/frontend/authApi";
import { getImageApi } from "@/services/frontend/settingApi";
import { setSingleBusiness } from "@/store/slice/businessSlice";
import { AuthUser } from "@/types/userType";
import { tryCatch } from "@/utils/tryCatch";
import { usePathname, useRouter } from "next/navigation";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

type LoginInput = {
    email: string,
    password: string
}

type LoginType = {
    handleChangeLogin: (e: { target: { name: string; value: string; }; }) => void
    loginUser: LoginInput
    setLoginUser: React.Dispatch<React.SetStateAction<LoginInput>>;
    handleLogin: (e: { preventDefault: () => void; }) => void
    handleLogout: () => void
}

type RegisterInputs = {
    username: string,
    email: string,
    password: string
}

type RegisterType = {
    registerInput: RegisterInputs,
    setRegisterInput: React.Dispatch<React.SetStateAction<RegisterInputs>>;
    handleChangeRegister: (e: { target: { name: string; value: string; }; }) => void
    handleSubmit: (e: { preventDefault: () => void; }) => void
}

type AuthProviderType = {
    user: AuthUser | null
    setUser: React.Dispatch<React.SetStateAction<AuthUser | null>>;
    authReady: boolean;
    setAuthReady: React.Dispatch<React.SetStateAction<boolean>>;
    initialization: () => void;
}

type OtpType = {
    otpInput: string
    setOtpInput: React.Dispatch<React.SetStateAction<string>>;
    otpVerify: () => void;
}

export const loginProvider = createContext<LoginType | null>(null)
export const registerProvider = createContext<RegisterType | null>(null)
export const authProvider = createContext<AuthProviderType | null>(null)
export const otpProvider = createContext<OtpType | null>(null)

export default function AuthContext({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null)

    const [loginUser, setLoginUser] = useState<LoginInput>({
        email: '',
        password: ''
    })

    const [registerInput, setRegisterInput] = useState<RegisterInputs>({
        username: '',
        email: '',
        password: ''
    })

    const [authReady, setAuthReady] = useState<boolean>(false)
    const [otpInput, setOtpInput] = useState('')

    function handleChangeLogin(e: { target: { name: string; value: string; }; }) {
        setLoginUser((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    function handleChangeRegister(e: { target: { name: string; value: string; }; }) {
        setRegisterInput((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const pathName = usePathname()
    const dispatch = useAppDispatch()

    useEffect(() => {
        if (pathName === '/owner/business') {
            dispatch(setSingleBusiness(null))
        }

    }, [dispatch, pathName])

    const router = useRouter()

    const ProfileImage = async () => {
        const [res, error] = await tryCatch(getImageApi())

        if (error) {
            console.log(error);
            return
        }

        setUser((prev) => {
            if (!prev) return prev
            return {
                ...prev,
                pfp: res?.data.user
            }
        })
    }

    async function handleLogin(e: { preventDefault: () => void; }) {
        e.preventDefault()
        const [res, error] = await tryCatch(loginApi({
            email: loginUser.email,
            password: loginUser.password
        }))

        if (error) {
            console.log(error);
            return
        }

        setUser(res?.data.user)
        setAccessToken(res?.data.accessToken)
        setAuthReady(true)
        if (res?.data.user) {
            router.push('/dashboard')
        }
    }

    async function handleSubmit(e: { preventDefault: () => void; }) {
        e.preventDefault()
        const [res, error] = await tryCatch(registerApi({
            username: registerInput.username,
            email: registerInput.email,
            password: registerInput.password
        }))

        if (error) {
            console.log(error);
            return
        }

        router.push('/auth/otp')
    }

    async function initialization() {
        const [res, error] = await tryCatch(tokenRotationApi())

        const token = res?.data.accessToken

        if (!token) {
            setAccessToken(null)
            return
        }

        if (error) {
            setAccessToken(null)
            setUser(null)
            console.log(error);
            return
        }

        setAccessToken(res?.data.accessToken)
        setUser(res?.data.user)
        setAuthReady(true)
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        initialization()
    }, [])

    async function handleLogout() {
        const [res, error] = await tryCatch(logoutApi())

        if (error) {
            console.log(error);
            return
        }

        if (res?.data.logout) {
            setAccessToken(null)
            setAuthReady(false)
            setUser(null)
            router.replace('/auth/login')
        }

    }

    useEffect(() => {
        if (!authReady) return
        const interval = setInterval(
            ProfileImage,
            50 * 60 * 1000
        )

        return () => clearInterval(interval)

    }, [authReady])


    async function otpVerify() {
        const [res, error] = await tryCatch(otpVerifyApi({
            otp: otpInput
        }))

        if (error) {
            console.log(error);
            setUser(null)
            setAccessToken(null)
            return
        }

        setUser(res?.data.user)
        setAccessToken(res?.data.accessToken)

        if (res?.data.user) {
            router.push('/dashboard')
        }

    }

    return (
        <loginProvider.Provider value={{ handleChangeLogin, loginUser, setLoginUser, handleLogin, handleLogout }}>
            <registerProvider.Provider value={{ handleChangeRegister, registerInput, setRegisterInput, handleSubmit }}>
                <authProvider.Provider value={{ user, setUser, setAuthReady, authReady, initialization }}>
                    <otpProvider.Provider value={{ otpInput, setOtpInput, otpVerify }}>
                        {children}
                    </otpProvider.Provider>
                </authProvider.Provider>
            </registerProvider.Provider>
        </loginProvider.Provider>
    )
}

export function useLogin() {
    const context = useContext(loginProvider)
    if (!context) {
        throw new Error('uselogin must be inside loginProvider')
    }
    return context
}

export function useRegister() {
    const context = useContext(registerProvider)
    if (!context) {
        throw new Error('useRegister must be inside registerProvider')
    }
    return context
}

export function useAuth() {
    const context = useContext(authProvider)
    if (!context) {
        throw new Error('useAuth must be inside authProvider')
    }
    return context
}

export function useOtp() {
    const context = useContext(otpProvider)

    if (!context) {
        throw new Error('otpProvider must ne inside useOtp')
    }
    return context
}