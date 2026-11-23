"use client"
import Image from "next/image";
import icon from '@/assets/icon.png'
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RiBarChartLine, RiBuildingLine, RiLogoutBoxLine, RiSettings2Line } from "@remixicon/react";
import { useLogin } from "@/contexts/authContext";
export default function AllBusinessLeftSide() {
    const pathname = usePathname()

    const link = [
        {
            name: "All Businesses",
            link: '/owner/business',
            icon: RiBuildingLine
        },
        {
            name: 'Analytics',
            link: '/owner/analytics',
            icon: RiBarChartLine
        },
        {
            name: "Setting",
            link: '/owner/setting',
            icon: RiSettings2Line
        },
    ]

    const { handleLogout } = useLogin()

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
                        BUSINESS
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
                    <div className="pt-73">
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