"use client"

import { useUpdateBusiness } from "@/contexts/BusinessContext"
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook"
import { setDeleteModal } from "@/store/slice/teamSlice"
import { deleteMemberThunk, teamMemberThunk } from "@/store/thunk/businessThunk"
import {
    RiDeleteBin6Line,
    RiErrorWarningLine,
    RiCloseLine,
} from "@remixicon/react"

export default function DeleteTeamMember() {
    const { deleteModal } = useAppSelector((state) => state.deleteModal)
    const { openTeamDetail } = useAppSelector((state) => state.openDetail)
    const dispatch = useAppDispatch()
    const { singleBusiness } = useAppSelector((state) => state.singleBusiness)
    const { deleteLoading } = useAppSelector((state) => state.deleteTeam)
    const { setStat } = useUpdateBusiness()

    const closeModal = () => {
        dispatch(setDeleteModal(false))
    }

    async function DeleteHandle() {

        if (!singleBusiness?.id || !openTeamDetail) return
        await dispatch(deleteMemberThunk({ businesId: singleBusiness?.id, id: openTeamDetail }))
        closeModal()
        await dispatch(teamMemberThunk({ businessId: singleBusiness?.id, page: 1, role: '' }))
        setStat((prev) => ({
            ...prev,
            totalMember: prev.totalMember - 1
        }))
    }

    return (
        <>
            {deleteModal && (
                <>
                    <div
                        onClick={closeModal}
                        className="fixed inset-0 z-[300] bg-black/60 backdrop-blur-sm"
                    />

                    <div className="fixed left-1/2 top-1/2 z-[301] w-[440px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#26334B] bg-[#111C33] p-6 text-gray-200 shadow-2xl">

                        <button
                            onClick={closeModal}
                            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-white/5 hover:text-white"
                        >
                            <RiCloseLine size={20} />
                        </button>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10 text-red-400">
                            <RiDeleteBin6Line size={24} />
                        </div>

                        <div className="mt-5">
                            <h2 className="text-lg font-semibold text-gray-100">
                                Remove team member?
                            </h2>

                            <p className="mt-2 text-sm leading-relaxed text-gray-400">
                                Are you sure you want to remove this member from your business team?
                                They will lose access to this business and its shared data.
                            </p>
                        </div>

                        <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-500/15 bg-amber-500/5 p-3">
                            <RiErrorWarningLine className="mt-0.5 shrink-0 text-amber-400" size={17} />
                            <p className="text-xs leading-relaxed text-amber-300/80">
                                This action will revoke the member&apos;s access to this business.
                            </p>
                        </div>

                        <div className="mt-6 flex items-center justify-end gap-3">
                            <button
                                onClick={closeModal}
                                className="rounded-lg border border-[#26334B] px-4 py-2 text-sm font-medium text-gray-300 transition hover:bg-white/5 hover:text-white"
                            >
                                Cancel
                            </button>

                            <button disabled={deleteLoading}
                                onClick={DeleteHandle}
                                className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600 disabled:opacity-55 disabled:cursor-not-allowed"
                            >
                                <RiDeleteBin6Line size={16} />
                                {deleteLoading ? 'Removing' : 'Remove Member'}
                            </button>
                        </div>
                    </div>
                </>
            )}
        </>
    )
}