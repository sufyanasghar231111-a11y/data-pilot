"use client"
import { useAnalyst } from "@/contexts/AnalystContext";
import { useBusiness } from "@/contexts/BusinessContext";
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook";
import { setAddAnalyst } from "@/store/slice/businessSlice";
import { RiBarChartBoxLine, RiCloseLine, RiMailSendLine } from "@remixicon/react";
import { useParams } from "next/navigation";

export default function AddAnalystModal() {
    const dispatch = useAppDispatch()
    const { addAnalyst } = useAppSelector((state) => state.addAnalyst)
    const { SendInvite, setEmail, email } = useAnalyst()
    const { toggle } = useBusiness()
    const { id } = useParams()
    return (
        <>
            {
                addAnalyst && (
                    <>
                        <div onClick={() => { dispatch(setAddAnalyst(false)) }} className="w-full h-full inset-0 fixed bg-black/50 z-300" />
                        <div className="w-96 fixed top-1/2 left-1/2 rounded-xl -translate-x-1/2 -translate-y-1/2 z-301 p-6 text-gray-200 card">

                            <div className="flex items-start justify-between mb-6">
                                <div>
                                    <h2 className="text-lg font-semibold">Invite Analyst</h2>
                                    <p className="text-sm text-gray-400 mt-1">
                                        Add an analyst to collaborate with your business.
                                    </p>
                                </div>

                                <button onClick={() => { dispatch(setAddAnalyst(false)) }} className="text-gray-400 hover:text-white">
                                    <RiCloseLine size={21} />
                                </button>
                            </div>

                            <div className="mb-5">
                                <label className="block text-sm font-medium mb-2">
                                    Analyst Email
                                </label>

                                <input onChange={(elem) => { setEmail(elem.target.value) }}
                                    value={email}
                                    type="email"
                                    placeholder="analyst@example.com"
                                    className="w-full bg-[#171A26] border border-[#303548] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500 placeholder:text-gray-500"
                                />

                                <p className="text-xs text-gray-500 mt-2">
                                    An invitation will be sent to this email address.
                                </p>
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-medium mb-2">
                                    Assigned Role
                                </label>

                                <div className="flex items-center gap-3 bg-[#171A26] border border-[#303548] rounded-lg p-3">
                                    <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                                        <RiBarChartBoxLine size={19} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-medium">Analyst</p>
                                        <p className="text-xs text-gray-500">
                                            Access business analytics and reports
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-end gap-3">
                                <button onClick={() => { dispatch(setAddAnalyst(false)) }} className="px-4 py-2 text-sm text-gray-400 hover:text-white">
                                    Cancel
                                </button>

                                <button onClick={() => {
                                    const businessId = toggle || String(id)
                                    if (!businessId) return
                                    SendInvite(businessId)
                                }} type='button' className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-medium text-white flex items-center gap-2">
                                    <RiMailSendLine size={16} />
                                    Send Invitation
                                </button>
                            </div>
                        </div>
                    </>
                )
            }

        </>
    )
}