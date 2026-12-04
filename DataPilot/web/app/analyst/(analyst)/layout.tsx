import AllBusinessLeftSide from "@/components/analystComponent/allbusiness/AllBusinessLeftSide";
import AnalystNavBar from "@/components/analystComponent/allbusiness/AnalystNavBar";
import { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <div className="w-full h-screen relative flex">
            <div className="w-[20%] h-full">
                <AllBusinessLeftSide />
            </div>
            <div className="w-[80%] h-full bg-[#0B1224]">
                <AnalystNavBar />
                {children}
            </div>
        </div>
    )
}