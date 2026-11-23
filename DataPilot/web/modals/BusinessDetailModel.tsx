import { useBusiness } from "@/contexts/BusinessContext"
import { useAppDispatch } from "@/hooks/reduxHook"
import { setAddAnalyst, setUpdateBusinessModal } from "@/store/slice/businessSlice"

export default function BusinessDetailModal({ id }: { id: string }) {
    const { toggle } = useBusiness()

    const dispatch = useAppDispatch()

    return (
        <>
            {
                toggle === id && (
                    <div className="absolute right-10 top-5 z-50 flex w-30 flex-col overflow-hidden rounded-lg border border-[#26334B] bg-[#17243D] p-1.5 shadow-lg shadow-black/20">
                        <button onClick={() => {
                            dispatch(setUpdateBusinessModal(true))
                        }} className="rounded-md px-3 py-2 text-left text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-white">
                            Update
                        </button>
                        <button onClick={() => {
                            dispatch(setAddAnalyst(true))
                        }} className="rounded-md px-3 py-2 text-left text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-white">
                            Add Analyst
                        </button>
                        <button className="rounded-md px-3 py-2 text-left text-sm text-red-400 transition-colors hover:bg-red-500/10">
                            Delete
                        </button>
                    </div>
                )
            }
        </>
    )
}