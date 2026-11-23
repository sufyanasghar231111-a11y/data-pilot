"use client"
import Image from "next/image";
import icon from '@/assets/icon.png'
import { RiBarChartLine, RiBuildingLine, RiDashboardLine, RiFileChartLine, RiLogoutBoxLine, RiNotification3Line, RiSettings3Line, RiTeamLine } from "@remixicon/react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useAuth, useLogin } from "@/contexts/authContext";
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook";
import { useEffect } from "react";
import { singleBusinessThunk } from "@/store/thunk/businessThunk";
export default function OwnerLeftSide() {
    const { handleLogout } = useLogin()
    const dispatch = useAppDispatch()
    const { singleBusiness } = useAppSelector((state) => state.singleBusiness)
    const { authReady, user } = useAuth()
    const { id } = useParams()

    useEffect(() => {
        if (!id || !authReady || user?.role !== 'BUSINESS_OWNER') return
        dispatch(singleBusinessThunk(String(id)))
    }, [authReady, dispatch, id, user?.role])


    const link = [
        {
            name: 'Dashboard',
            link: `/owner/business/${singleBusiness?.id}/dashboard`,
            icon: RiDashboardLine
        },
        {
            name: 'My Business',
            link: `/owner/business/${singleBusiness?.id}/my-business`,
            icon: RiBuildingLine
        },
        {
            name: 'Analytics',
            link: `/owner/business/${singleBusiness?.id}/analytics`,
            icon: RiBarChartLine
        },
        {
            name: 'Reports',
            link: `/owner/business/${singleBusiness?.id}/reports`,
            icon: RiFileChartLine
        },
        {
            name: 'Team',
            link: `/owner/business/${singleBusiness?.id}/team`,
            icon: RiTeamLine
        },
        {
            name: 'Notification',
            link: `/owner/business/${singleBusiness?.id}/notifications`,
            icon: RiNotification3Line
        },
        {
            name: 'Setting',
            link: `/owner/business/${singleBusiness?.id}/setting`,
            icon: RiSettings3Line
        },
    ];

    const pathname = usePathname()

    return (
        <div className="text-white h-full fixed bg-[#080E20] w-[20%]">

            <div className="px-4 pt-6 ">

                <div className="flex items-center gap-3 mb-10 px-2">
                    <div className="w-10 h-10 relative">
                        <Image
                            src={icon}
                            alt="DataPilot"
                            fill
                            className="object-contain"
                            sizes="40px"
                        />
                    </div>
                    <h1 className="text-xl font-bold tracking-tight text-white">
                        DataPilot
                    </h1>
                </div>

                <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-3 mb-4">
                        Menu
                    </p>

                    {link.map((elem) => {
                        const active =
                            pathname === elem.link ||
                            pathname.startsWith(elem.link + '/');

                        const Icon = elem.icon;

                        return (
                            <Link
                                key={elem.link}
                                href={elem.link}
                                className={`
                        flex items-center gap-3 px-3 py-3 rounded-md
                        text-sm font-medium transition-all duration-200
                        ${active
                                        ? 'bg-indigo-500/15 text-indigo-400 border border-indigo-500/20'
                                        : 'text-slate-400 hover:bg-slate-800/70 hover:text-white'
                                    }
                    `}
                            >
                                <Icon size={20} />
                                <span>{elem.name}</span>
                            </Link>
                        );
                    })}
                    <div className="pt-18.5">
                        <button onClick={handleLogout} className="flex items-end gap-3 px-3 py-3.5 rounded-md w-full 
                        text-sm font-medium transition-all duration-200  text-slate-400 hover:bg-slate-800/70 hover:text-white">
                            <RiLogoutBoxLine size={20} />
                            <h1>Logout</h1>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}