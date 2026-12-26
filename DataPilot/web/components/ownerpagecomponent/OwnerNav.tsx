"use client"
import { useAuth } from "@/contexts/authContext"
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook"
import { setSearchInput } from "@/store/slice/businessSlice"
import { setSearchModal } from "@/store/slice/searchSlice"
import { Names } from "@/utils/Names"
import { RiArrowDownSLine, RiNotification2Line, RiSearch2Line } from "@remixicon/react"
import { useRouter } from "next/navigation"

export default function OwnerNav() {
    const { user } = useAuth()
    const dispatch = useAppDispatch()
    const { searchInput } = useAppSelector((state) => state.searchInput)
    const { singleBusiness } = useAppSelector((state) => state.singleBusiness)
    const router = useRouter()

    function handleSubmit(e: { preventDefault: () => void }) {
        e.preventDefault()
        dispatch(setSearchModal(false))
        dispatch(setSearchInput(''))
        if (searchInput === '') return
        if (singleBusiness?.id) {
            router.push(`/owner/business/${singleBusiness.id}/search?search=${encodeURIComponent(searchInput)}`)
        }
        else {
            router.push(`/owner/search?search=${encodeURIComponent(searchInput)}`)
        }
    }

    return (
        <div onClick={() => { dispatch(setSearchModal(false)) }} className=" h-16 bg-[#0F172B] border-b border-[#1E293B] fixed w-[80%] z-200">
            <div className="flex items-center justify-between w-full h-full px-6 gap-6">

                <form onSubmit={handleSubmit} className="flex-1">
                    <div onClick={(e) => {
                        e.stopPropagation()
                        dispatch(setSearchModal(true))
                    }} className="w-[55%] flex items-center gap-3 px-4 py-3 
                bg-[#080E20] border border-[#252F46] rounded-xl
                transition-all duration-200
                ">
                        <RiSearch2Line className="text-[#94A3B8] w-5 h-5 shrink-0" />
                        <input onChange={(elem) => {
                            dispatch(setSearchInput(elem.target.value))
                        }}
                            value={searchInput}
                            type="text"
                            placeholder="Search anything..."
                            className="outline-none text-sm w-full bg-transparent text-[#E2E8F0] placeholder:text-[#64748B]"
                        />
                    </div>
                </form>

                <div className="flex items-center gap-6">

                    <button className="relative p-2 rounded-lg hover:bg-[#1E293B] transition-colors">
                        <RiNotification2Line className="w-5 h-5 text-[#94A3B8] hover:text-white" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0F172B]" />
                    </button>

                    <div className="flex items-center gap-3 pl-5 border-l border-[#293449]">

                        <div className="w-9 h-9 rounded-full overflow-hidden bg-[#1E293B] border border-[#334155]">
                            {/* {user?.pfp && (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    key={user.pfp}
                                    src={user.pfp}
                                    alt="User profile"
                                    className="w-full h-full object-cover"
                                />
                            )} */}
                            <div className="flex items-center justify-center w-full h-full text-sm text-gray-400">
                                <Names username={user?.username} />
                            </div>
                        </div>

                        <div className="flex flex-col">
                            <span className="text-[13px] font-semibold text-[#E2E8F0]">
                                {user?.username}
                            </span>
                            <span className="text-[11px] text-[#94A3B8]">
                                Business Owner
                            </span>
                        </div>

                        <RiArrowDownSLine className="w-5 h-5 text-slate-400" />

                    </div>
                </div>
            </div>
        </div>
    )
}