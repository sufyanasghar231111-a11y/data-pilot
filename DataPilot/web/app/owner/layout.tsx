import allowedPage from "@/libs/auth/allowedPage";
import BusinessCreateModal from "@/modals/BusinessCreateModal";
import UpdateModal from "@/modals/UpdateModal";
import { ReactNode } from "react";

export default async function Layout({ children }: { children: ReactNode }) {
    await allowedPage('BUSINESS_OWNER')
    return (
        <div>
            <BusinessCreateModal />
            <UpdateModal />
            {children}
        </div>
    )
}