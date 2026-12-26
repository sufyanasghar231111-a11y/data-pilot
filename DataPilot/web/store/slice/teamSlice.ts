import { AuthUser } from "@/types/userType";
import { createSlice } from "@reduxjs/toolkit";
import { deleteMemberThunk, teamMemberThunk } from "../thunk/businessThunk";

export type TeamMemberType = {
    user: AuthUser,
    businessId: string,
    id:string
}

type TeamType = {
    getTeamMember: TeamMemberType[]
    pendingRequest: string,
    invitationPercentage: string
}

type InitialStateType = {
    getTeam: TeamType | null,
    teamLoading: boolean,
    teamError: null | string,
    deleteLoading: boolean,
    deleteError: null | string,
    deleteModal: boolean,
    openTeamDetail: null | string
}

const initialState: InitialStateType = {
    getTeam: null,
    teamLoading: false,
    teamError: null,
    deleteLoading: false,
    deleteError: null,
    deleteModal: false,
    openTeamDetail: null
}

export const getTeamSlice = createSlice(
    {
        name: 'get-team',
        initialState,
        reducers: {
           
        },
        extraReducers: (builder) => {
            builder
                .addCase(teamMemberThunk.pending, (state) => {
                    state.teamLoading = true;
                    state.teamError = null
                })
                .addCase(teamMemberThunk.fulfilled, (state, action) => {
                    state.teamLoading = false;
                    state.getTeam = action.payload
                })
                .addCase(teamMemberThunk.rejected, (state, action) => {
                    state.teamLoading = false;
                    state.teamError = action.error.message || 'Something Wrong'
                })
                .addCase(deleteMemberThunk.fulfilled, (state, action) => {
                    state.deleteLoading = false;
                    if (state.getTeam?.getTeamMember) {
                        state.getTeam.getTeamMember = state.getTeam?.getTeamMember.filter(elem => elem.user.id !== action.payload.id)
                    }
                })
        }
    }
)

export const deleteTeamSlice = createSlice(
    {
        name: 'delete-member',
        initialState,
        reducers: {},
        extraReducers: (builder) => {
            builder
                .addCase(deleteMemberThunk.pending, (state) => {
                    state.deleteLoading = true;
                    state.deleteError = null
                })
                .addCase(deleteMemberThunk.fulfilled, (state, action) => {
                    state.deleteLoading = false;
                    if (state.getTeam?.getTeamMember) {
                        state.getTeam.getTeamMember = state.getTeam?.getTeamMember.filter(elem => elem.user.id !== action.payload.id)
                    }
                })
                .addCase(deleteMemberThunk.rejected, (state, action) => {
                    state.deleteLoading = false;
                    state.deleteError = action.error.message || 'Something Wrong'
                })
        }
    }
)

export const openDeleteModal = createSlice(
    {
        name: 'delete-modal',
        initialState,
        reducers: {
            setDeleteModal: (state, action) => {
                state.deleteModal = action.payload
            }
        }
    }
)

export const openDetail = createSlice(
    {
        name: 'open-detail',
        initialState,
        reducers: {
            setOpenTeamDetail: (state, action) => {
                state.openTeamDetail = action.payload
            }
        }
    }
)



export const getTeamReducer = getTeamSlice.reducer
export const { setDeleteModal } = openDeleteModal.actions
export const { setOpenTeamDetail } = openDetail.actions
export const openDeleteReducer = openDeleteModal.reducer
export const openDetailReducer = openDetail.reducer
export const deleteTeamReducer = deleteTeamSlice.reducer