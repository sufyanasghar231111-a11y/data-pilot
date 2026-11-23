import AllBusinessLeftSide from "@/components/ownerpagecomponent/AllBusinesscomponent/AllBusinessLeftSide";
import OwnerNav from "@/components/ownerpagecomponent/OwnerNav";
import allowedPage from "@/libs/auth/allowedPage";
import AddAnalystModal from "@/modals/AddAnalystModal";
import { ReactNode } from "react";
export const instant = false
export default async function Layout({ children }: { children: ReactNode }) {
    await allowedPage('BUSINESS_OWNER')
    return (
        <div className="w-full h-screen relative flex">
            <AddAnalystModal />
            <div className="w-[20%] h-[100%] ">
                <AllBusinessLeftSide />
            </div>
            <div className="w-[80%] min-h-screen  bg-[#0B1224]">
                <OwnerNav />
                {children}
            </div>
        </div>
    )
}