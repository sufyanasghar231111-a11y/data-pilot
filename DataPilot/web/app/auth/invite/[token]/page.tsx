import GetCurrentUser from "@/libs/auth/getCurrentUser"
import InviteForm from "./InviteForm"
export const instant = false
export default async function AnalystRegister() {
    await GetCurrentUser()
    return <InviteForm />
}