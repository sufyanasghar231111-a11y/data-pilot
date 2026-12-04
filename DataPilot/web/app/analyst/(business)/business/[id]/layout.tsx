import AnalystNavBar from "@/components/analystComponent/allbusiness/AnalystNavBar";
import SingleBusinessLeftSide from "@/components/analystComponent/singlebusiness/SingleBusinessLeftSide";
import { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <div className="flex w-full h-screen relative">
            <div className="w-[20%] h-full">
                <SingleBusinessLeftSide />
            </div>
            <div className="w-[80%] h-full bg-[#0B1224]">
                <AnalystNavBar />
                {children}
            </div>
        </div>
    )
}