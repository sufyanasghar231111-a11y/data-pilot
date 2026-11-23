"use client"
import { useOtp } from "@/contexts/authContext"

export default function OtpVerify() {
    const { otpInput, setOtpInput, otpVerify } = useOtp()
    return (
        <div>
            <input type="text" value={otpInput} onChange={(elem) => { setOtpInput(elem.target.value) }} className="border" />
            <button onClick={otpVerify}>Submit</button>
        </div>
    )
}