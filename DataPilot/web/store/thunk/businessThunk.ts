import { deleteTeamApi, getTeamApi } from "@/services/frontend/analystApi";
import { getSingleBusinessApi, recentActivityApi } from "@/services/frontend/businessApi";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const singleBusinessThunk = createAsyncThunk(
    '/owner/single-business',
    async (conversationId: string) => {
        const res = await getSingleBusinessApi(conversationId)
        return res.data.singleBusiness
    }
)

export const recentActivityThunk = createAsyncThunk(
    '/single-dashboard/recent-activity',
    async (businessId: string) => {
        const res = await recentActivityApi(businessId)
        return res.data
    }
)

export const teamMemberThunk = createAsyncThunk(
    '/teams/team-member/get',
    async ({businessId, page, role}:{businessId: string, page:number, role:string}) => {
        const res = await getTeamApi(businessId, page, role)
        return res.data
    }
)

export const deleteMemberThunk = createAsyncThunk(
    '/teams/delete-member/businessId/id',
    async ({ businesId, id }: { businesId: string, id: string }) => {
        const res = await deleteTeamApi(businesId, id)
        return res.data.deleteTeamMember
    }
)