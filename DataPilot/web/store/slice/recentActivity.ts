import { createSlice } from "@reduxjs/toolkit";
import { recentActivityThunk } from "../thunk/businessThunk";

type RecentType = {
    types: string,
    date: string,
    status: string,
    name: string,
    id: string
}

type ReportType = {
    reportName: string,
    status: string,
    format: string,
    createdAt: string,
    id: string,
    reportType: "SALES" | "REVENUE" | "TEAM"
}

type RecentActivity = {
    recentActivity: RecentType[],
    recentReport: ReportType[]
}

type InitialState = {
    recentActivity: RecentActivity | null
    recentLoading: boolean,
    recentError: null | string
}

const initialState: InitialState = {
    recentActivity: null,
    recentLoading: false,
    recentError: null
}

export const recentActivitySlice = createSlice(
    {
        name: 'recent-activity',
        initialState,
        reducers: {},
        extraReducers: (builder) => {
            builder
                .addCase(recentActivityThunk.pending, (state) => {
                    state.recentLoading = true;
                    state.recentError = null
                })
                .addCase(recentActivityThunk.fulfilled, (state, action) => {
                    state.recentLoading = false;
                    state.recentActivity = action.payload
                })
                .addCase(recentActivityThunk.rejected, (state, action) => {
                    state.recentLoading = false;
                    state.recentError = action.error.message || 'Something Went Wrong'
                })
        }
    }
)

export const recentActivityReducer = recentActivitySlice.reducer