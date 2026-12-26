import { useUpdateBusiness } from "@/contexts/BusinessContext";
import { useAppSelector } from "@/hooks/reduxHook";
import { RiArrowLeftSLine, RiArrowRightSLine } from "@remixicon/react";

export default function Pagination({ page, setPage }: { page: number, setPage: React.Dispatch<React.SetStateAction<number>> }) {
    const { getTeam } = useAppSelector((state) => state.teamMember)
    const { stat } = useUpdateBusiness()
    const total = Math.ceil((stat.totalMember) / 8)
    return (
        <div className="flex items-center justify-between border-t border-[#26334B] pt-3 mt-3">
            <p className="text-xs text-gray-400">
                Showing <span className="text-gray-200 font-medium">{(getTeam?.getTeamMember.length || 0) > 0 && '1-'}{getTeam?.getTeamMember.length || 0}</span> of{" "}
                <span className="text-gray-200 font-medium">{stat.totalMember || 0}</span> members
            </p>

            <div className="flex items-center gap-1.5">
                <button onClick={() => { setPage(prev => prev - 1) }}
                    className="flex h-8 w-8 items-center justify-center rounded-md border border-[#26334B] text-gray-400 transition hover:bg-[#1B2942] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
                    disabled={page === 1}
                >
                    <RiArrowLeftSLine size={18} />
                </button>
                {
                    [1, 2, 3].map((elem) => {
                        return <button disabled={elem > total} key={elem} onClick={() => { setPage(elem) }} className={`h-8 w-8 rounded-md disabled:opacity-45 disabled:cursor-not-allowed ${page === elem ? 'bg-blue-600 ':""}  text-sm font-medium text-white`}>
                            {elem}
                        </button>
                    })
                }
                <span className="px-1 text-gray-500">...</span>

                <button disabled={(getTeam?.getTeamMember.length || 0) < 8} onClick={() => { setPage(prev => prev + 1) }} className="flex h-8 w-8 items-center justify-center rounded-md border border-[#26334B] text-gray-400 transition hover:bg-[#1B2942] hover:text-white disabled:opacity-45 disabled:cursor-not-allowed">
                    <RiArrowRightSLine size={18} />
                </button>
            </div>
        </div>
    )
}