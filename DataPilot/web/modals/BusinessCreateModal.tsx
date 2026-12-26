"use client"
import { useBusiness } from "@/contexts/BusinessContext"
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHook"
import { setBusinessCreateModal } from "@/store/slice/businessSlice"

export default function BusinessCreateModal() {
    const { CreateBusiness, handleChangeBusiness, businessCreate } = useBusiness()
    const dispatch = useAppDispatch()
    const { businessCreateModal } = useAppSelector((state) => state.businessCreateModal)

    return (
        <>
            {
                businessCreateModal && (
                    <>
                        <div
                            onClick={() => dispatch(setBusinessCreateModal(false))}
                            className="w-full h-full inset-0 fixed bg-black/50 z-300"
                        />

                        <div className="w-96 max-w-[calc(100%-2rem)] fixed top-1/2 left-1/2 rounded-xl -translate-x-1/2 -translate-y-1/2 z-301 p-6 text-gray-200 card">

                            <div className="flex items-start justify-between mb-6">
                                <div>
                                    <h2 className="text-lg font-semibold text-white">
                                        Create Business
                                    </h2>
                                    <p className="text-xs text-gray-400 mt-1">
                                        Add a new business to your workspace.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => dispatch(setBusinessCreateModal(false))}
                                    className="text-gray-400 hover:text-white transition"
                                >
                                    ✕
                                </button>
                            </div>

                            <form onSubmit={CreateBusiness} className="space-y-4">

                                <div>
                                    <label className="block text-sm text-gray-300 mb-2">
                                        Business Name
                                    </label>
                                    <input
                                        onChange={handleChangeBusiness}
                                        value={businessCreate.name}
                                        name='name'
                                        type="text"
                                        placeholder="e.g. Tech Solutions"
                                        className="w-full bg-[#0B1427] border border-[#26334B] rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-blue-500 placeholder:text-gray-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-300 mb-2">
                                        Description
                                    </label>
                                    <textarea
                                        onChange={handleChangeBusiness}
                                        value={businessCreate.description}
                                        name='description'
                                        rows={3}
                                        placeholder="Describe your business..."
                                        className="w-full resize-none bg-[#0B1427] border border-[#26334B] rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-blue-500 placeholder:text-gray-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-300 mb-2">
                                        Industry
                                    </label>
                                    <select
                                        onChange={handleChangeBusiness}
                                        value={businessCreate.industry}
                                        name='industry'
                                        className="w-full bg-[#0B1427] border border-[#26334B] rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-blue-500"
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

                                <div className="flex items-center justify-end gap-3 pt-3">
                                    <button
                                        type="button"
                                        onClick={() => dispatch(setBusinessCreateModal(false))}
                                        className="px-4 py-2 rounded-lg text-sm text-gray-300 hover:bg-[#26334B] transition"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-blue-600 transition"
                                    >
                                        Create Business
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