import { RiArrowLeftSLine, RiArrowRightSLine } from "@remixicon/react"

export default function ReportPagination() {
    return (
        <div className="flex items-center justify-between  pt-3 pb-1">
            <p className="text-xs text-gray-400">
                Showing <span className="text-gray-200 font-medium"></span> of{" "}
                <span className="text-gray-200 font-medium"></span> members
            </p>

            <div className="flex items-center gap-1.5">
                <button
                    className="flex h-8 w-8 items-center justify-center rounded-md border border-[#26334B] text-gray-400 transition hover:bg-[#1B2942] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    <RiArrowLeftSLine size={18} />
                </button>
                {
                    [1, 2, 3].map((elem) => {
                        return <button key={elem} className={`h-8 w-8 rounded-md disabled:opacity-45 disabled:cursor-not-allowed   text-sm font-medium text-white`}>
                            {elem}
                        </button>
                    })
                }
                <span className="px-1 text-gray-500">...</span>

                <button className="flex h-8 w-8 items-center justify-center rounded-md border border-[#26334B] text-gray-400 transition hover:bg-[#1B2942] hover:text-white disabled:opacity-45 disabled:cursor-not-allowed">
                    <RiArrowRightSLine size={18} />
                </button>
            </div>
        </div>
    )
}