"use client"
import { useAppSelector } from "@/hooks/reduxHook";
import { Names } from "@/utils/Names";
import { RiArrowDownSLine, RiCloseLine, RiDeleteBin6Line, RiFilter3Line, RiSearch2Line, RiTeamLine } from "@remixicon/react";
import Pagination from "./Pagination";
import { useState } from "react";
import { useEffect } from "react";
import { useAuth } from "@/contexts/authContext";
import { useAppDispatch } from "@/hooks/reduxHook";
import { teamMemberThunk } from "@/store/thunk/businessThunk";
import { setDeleteModal, setOpenTeamDetail } from "@/store/slice/teamSlice";


export default function AllTeamDetail() {
  const { getTeam } = useAppSelector((state) => state.teamMember)
  const [searchMember, setSearchMember] = useState('')
  const filterTeam = getTeam?.getTeamMember.filter((elem) => elem.user.username.toLocaleLowerCase().includes(searchMember.trim().toLocaleLowerCase()) || elem.user.email.toLocaleLowerCase().includes(searchMember.trim().toLocaleLowerCase()))

  const { authReady, user } = useAuth()
  const dispatch = useAppDispatch()
  const { singleBusiness } = useAppSelector((state) => state.singleBusiness)
  const [page, setPage] = useState(1)
  const [role, setRole] = useState('')
  useEffect(() => {
    if (!authReady || user?.role !== 'BUSINESS_OWNER' || !singleBusiness?.id) return
    dispatch(teamMemberThunk({ businessId: singleBusiness?.id, page, role }))
  }, [authReady, dispatch, page, role, singleBusiness?.id, user?.role])
  const { openTeamDetail } = useAppSelector((state) => state.openDetail)

  function handleOpen(id: string) {
    dispatch(setOpenTeamDetail((openTeamDetail === id ? null : id)))
  }

  return (
    <div className="bg-[#0B1224] px-4 py-2">
      <div className="card rounded-md border border-white/15 bg-black px-4 pt-4 pb-2 text-white">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold">Team Members</h2>
          <span className="text-xs text-gray-300">{getTeam?.getTeamMember.length || 0} members</span>
        </div>

        <div className="flex items-center gap-3 pb-4">
          <div className="flex h-10 flex-1 items-center gap-2 rounded-lg border border-[#26334B] bg-[#111C33] px-3 transition-colors focus-within:border-blue-500/50">
            <RiSearch2Line size={18} className="shrink-0 text-gray-400" />
            <input
              onChange={(elem) => { setSearchMember(elem.target.value) }}
              value={searchMember}
              type="text"
              className="w-full bg-transparent text-sm text-gray-200 outline-none placeholder:text-gray-500"
              placeholder="Search members..."
            />
          </div>

          <div className="group relative">
            <button
              type="button"
              className="flex h-10 min-w-[140px] items-center justify-between gap-3 rounded-lg border border-[#26334B] bg-[#111C33] px-3 text-sm text-gray-300 transition-colors hover:border-blue-500/40 hover:bg-[#17243D] focus:border-blue-500/50 focus:outline-none"
            >
              <span>Role</span>

              <RiArrowDownSLine className="h-4 w-4 shrink-0 text-gray-400 transition-transform group-focus-within:rotate-180" />
            </button>
            <div className="absolute right-0 top-full z-50 mt-2 hidden w-48 rounded-lg border border-[#26334B] bg-[#111C33] p-2 shadow-xl shadow-black/30 group-focus-within:block">
              <p className="px-3 py-2 text-xs font-semibold text-gray-500">
                SELECT ROLE
              </p>

              {["BUSINESS_OWNER", "BUSINESS_ANALYST"].map((role) => (
                <button onClick={() => { setRole(role) }}
                  key={role}
                  type="button"
                  className="w-full rounded-md px-3 py-2 text-left text-xs text-gray-300 transition-colors hover:bg-blue-500/10 hover:text-blue-400 focus:bg-blue-500/10 focus:text-blue-400 focus:outline-none">
                  {role}
                </button>
              ))}
            </div>
          </div>

          <div className="group relative">
            <button
              type="button"
              className="flex h-10 min-w-[140px] items-center justify-between gap-3 rounded-lg border border-[#26334B] bg-[#111C33] px-3 text-sm text-gray-300 transition-colors hover:border-blue-500/40 hover:bg-[#17243D] focus:border-blue-500/50 focus:outline-none"
            >
              <span>Status</span>

              <RiArrowDownSLine className="h-4 w-4 shrink-0 text-gray-400 transition-transform group-focus-within:rotate-180" />
            </button>


            <div className="absolute right-0 top-full z-50 mt-2 hidden w-48 rounded-lg border border-[#26334B] bg-[#111C33] p-2 shadow-xl shadow-black/30 group-focus-within:block">
              <p className="px-3 py-2 text-xs font-semibold text-gray-500">
                SELECT STATUS
              </p>

              {["Active", "Inactive", "Pending"].map((status) => (
                <button
                  key={status}
                  type="button"
                  className="w-full rounded-md px-3 py-2 text-left text-xs text-gray-300 transition-colors hover:bg-blue-500/10 hover:text-blue-400 focus:bg-blue-500/10 focus:text-blue-400 focus:outline-none"
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
          <div className="">
            {
              role !== '' && (
                <button className="hover:bg-gray-700 rounded-md " onClick={() => {
                  setRole('')
                }}>
                  <RiCloseLine className="text-gray-300" />
                </button>
              )
            }
          </div>
        </div>

        {
          (filterTeam?.length || 0) > 0 ? (
            filterTeam?.map((elem) => {
              return <div
                key={elem.user.id}
                className="flex items-center relative gap-4 border-t border-[#26334B] px-3 py-2.5 transition-colors "
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-sm font-semibold text-blue-400">
                  <Names username={elem.user.username} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-gray-100">
                    {elem.user.username}
                  </p>
                  <p className="truncate text-xs text-gray-400 mt-1">
                    {elem.user.email}
                  </p>
                </div>

                <span className="w-35 truncate text-xs font-medium text-gray-400">
                  {elem.user.role}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Active
                </span>

                <button onClick={() => {
                  handleOpen(elem.user.id)
                }}
                  type="button"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  ⋮
                </button>
                {
                  elem.user.id === openTeamDetail && (
                    <div className="absolute right-9 top-6 z-50 mt-2 w-36 rounded-lg border border-[#26334B] bg-[#111C33] p-1.5 shadow-xl shadow-black/30">
                      <button onClick={() => {
                        dispatch(setDeleteModal(true))
                      }}
                        type="button"
                        className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs font-medium text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
                      >
                        <RiDeleteBin6Line size={16} />
                        Delete
                      </button>
                    </div>
                  )
                }
              </div>
            })
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#26334B] bg-[#111C33] text-gray-400">
                <RiTeamLine size={26} />
              </div>

              <h3 className="mt-4 text-sm font-semibold text-gray-200">
                No members found
              </h3>

              <p className="mt-1 max-w-xs text-xs leading-relaxed text-gray-400">
                There are no team members to display right now
              </p>
            </div>
          )
        }

        <Pagination page={page} setPage={setPage} />
      </div>
    </div>
  );
}