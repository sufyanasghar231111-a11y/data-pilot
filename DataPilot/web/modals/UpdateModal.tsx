"use client"
import { useAuth } from "@/contexts/authContext"
import { useBusiness, useUpdateBusiness } from "@/contexts/BusinessContext"
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook"
import { updateBusinessApi } from "@/services/frontend/businessApi"
import { setSingleBusiness, setUpdateBusinessModal } from "@/store/slice/businessSlice"
import { singleBusinessThunk } from "@/store/thunk/businessThunk"
import { tryCatch } from "@/utils/tryCatch"
import { useParams } from "next/navigation"
import { useEffect } from "react"

export default function UpdateModal() {
    const dispatch = useAppDispatch()
    const { updateBusiness, handleChangeUpdate } = useUpdateBusiness()
    const { setBusiness, toggle } = useBusiness()
    const { updateBusinessModal } = useAppSelector((state) => state.updateBusinessModal)
    const { authReady, user } = useAuth()

    const data = toggle
    const { id } = useParams()
    const businessId = data || String(id)
    async function UpdateBusiness(e: { preventDefault: () => void }) {
        e.preventDefault()
        
        if (!businessId) return
        const [res, error] = await tryCatch(updateBusinessApi(businessId, {
            name: updateBusiness.name,
            description: updateBusiness.description,
            industry: updateBusiness.industry
        }))

        if (error) {
            console.log(error);
            return
        }

        setBusiness((prev) =>
            prev.map((elem) =>
                elem.id === businessId ?
                    {
                        ...elem,
                        name: res?.data.updateBusiness.name,
                        description: res?.data.updateBusiness.description,
                        industry: res?.data.updateBusiness.industry
                    } : elem
            )
        )

        dispatch(setSingleBusiness(res?.data.updateBusiness))

        dispatch(setUpdateBusinessModal(false))
    }

    useEffect(() => {
        if (!authReady || user?.role !== 'BUSINESS_OWNER' || !data) return
        dispatch(singleBusinessThunk(data))
    }, [authReady, data, dispatch, user?.role])

    return (
        <>
            {
                updateBusinessModal && (
                    <>
                        <div
                            onClick={() => dispatch(setUpdateBusinessModal(false))}
                            className="w-full h-full inset-0 fixed bg-black/60 backdrop-blur-sm z-[300]"
                        />

                        <div className="w-[440px] max-w-[calc(100%-32px)] fixed top-1/2 left-1/2 rounded-2xl -translate-x-1/2 -translate-y-1/2 z-[301] p-6 text-gray-200 bg-[#111C33] border border-[#26334B] shadow-2xl">

                            <div className="flex items-start justify-between mb-6">
                                <div>
                                    <h2 className="text-lg font-semibold text-white">
                                        Update Business
                                    </h2>
                                    <p className="text-sm text-gray-400 mt-1">
                                        Make changes to your business information.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => dispatch(setUpdateBusinessModal(false))}
                                    className="text-gray-400 hover:text-white transition"
                                >
                                    <i className="ri-close-line text-xl"></i>
                                </button>
                            </div>

                            <form onSubmit={UpdateBusiness} className="space-y-5">

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Business Name
                                    </label>

                                    <input
                                        type="text"
                                        value={updateBusiness.name}
                                        onChange={handleChangeUpdate}
                                        name='name'
                                        placeholder="Enter business name"
                                        className="w-full h-11 px-3 rounded-lg bg-[#0B1428] border border-[#26334B] text-sm text-white placeholder:text-gray-500 outline-none focus:border-blue-500 transition"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Industry
                                    </label>

                                    <select
                                        value={updateBusiness.industry}
                                        onChange={handleChangeUpdate}
                                        name='industry'
                                        className="w-full h-11 px-3 rounded-lg bg-[#0B1428] border border-[#26334B] text-sm text-gray-300 outline-none focus:border-blue-500 transition"
                                    >
                                        <option value="" disabled>Select industry</option>
                                        <option value="RETAIL">Retail</option>
                                        <option value="E_COMMERCE">E-commerce</option>
                                        <option value="MANUFACTURING">Manufacturing</option>
                                        <option value="FOOD_AND_BEVERAGE">Food & Beverage</option>
                                        <option value="HEALTHCARE">Healthcare</option>
                                        <option value="EDUCATION">Education</option>
                                        <option value="TECHNOLOGY">Technology</option>
                                        <option value="FINANCE">Finance</option>
                                        <option value="REAL_ESTATE">Real Estate</option>
                                        <option value="OTHER">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Description
                                        <span className="text-gray-500 font-normal ml-1">
                                            (Optional)
                                        </span>
                                    </label>

                                    <textarea
                                        rows={4}
                                        value={updateBusiness.description}
                                        onChange={handleChangeUpdate}
                                        name='description'
                                        placeholder="Describe your business..."
                                        className="w-full p-3 rounded-lg bg-[#0B1428] border border-[#26334B] text-sm text-white placeholder:text-gray-500 outline-none focus:border-blue-500 resize-none transition"
                                    />
                                </div>

                                <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#26334B]">
                                    <button
                                        type="button"
                                        onClick={() => dispatch(setUpdateBusinessModal(false))}
                                        className="px-4 h-10 rounded-lg text-sm text-gray-300 hover:bg-[#1C2942] transition"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="px-5 h-10 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium transition shadow-lg shadow-purple-900/20"
                                    >
                                        Save Changes
                                    </button>
                                </div>

                            </form>
                        </div>
                    </>
                )
            }

        </>
    )
}