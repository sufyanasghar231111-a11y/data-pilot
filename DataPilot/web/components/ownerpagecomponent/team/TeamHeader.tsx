"use client"
import { useAppDispatch } from "@/hooks/reduxHook";
import { setAddAnalyst } from "@/store/slice/businessSlice";
import { RiUserAddLine } from "@remixicon/react";

export default function TeamHeader() {
    const dispatch = useAppDispatch()
    return (
        <div className="pt-20 px-4 pb-2">
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <h1 className="text-xl font-semibold text-gray-100">
                            Team Members
                        </h1>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                        Manage your business team members and their access permissions.
                    </p>
                </div>

                <button onClick={() => {
                    dispatch(setAddAnalyst(true))
                }} className="flex items-center gap-2 bg-[#172554] hover:bg-[#1E3A8A] border border-[#1E40AF]/60 text-blue-100 px-4 py-2.5 rounded text-sm font-medium transition-all duration-200">
                    <RiUserAddLine className="w-5.5 h-5.5" />
                    <span>Add Analyst</span>
                </button>
            </div>
        </div>
    );
}
