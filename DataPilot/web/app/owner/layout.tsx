import allowedPage from "@/libs/auth/allowedPage";
import AddAnalystModal from "@/modals/AddAnalystModal";
import BusinessCreateModal from "@/modals/BusinessCreateModal";
import DeleteTeamMember from "@/modals/DeleteTeamMember";
import ReportGenerateModal from "@/modals/ReportGenerateModal";
import SearchModal from "@/modals/SearchModal";
import UpdateModal from "@/modals/UpdateModal";
import { ReactNode } from "react";

export default async function Layout({ children }: { children: ReactNode }) {
    await allowedPage('BUSINESS_OWNER')
    return (
        <div className=" relative">
            <BusinessCreateModal />
            <UpdateModal />
            <DeleteTeamMember />
            <AddAnalystModal />
            <ReportGenerateModal />
            <SearchModal />
            {children}
        </div>
    )
}