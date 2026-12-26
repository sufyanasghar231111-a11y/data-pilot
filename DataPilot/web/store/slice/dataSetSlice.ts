import { GetDataSet } from "@/types/dataSetType";
import { createSlice } from "@reduxjs/toolkit";
import { getDatasetThunk } from "../thunk/datasetThunk";


type InitialState = {
    getDataSet: null | GetDataSet,
    datasetLoading: boolean,
    datasetError: null | string,
    datasetPage: number,
    datasetStatus: string,
    datasetStartDate: string,
    datasetEndDate: string,
    hasMore: boolean,
    loadingMore: boolean
}

const initialState: InitialState = {
    getDataSet: null,
    datasetLoading: false,
    datasetError: null,
    datasetPage: 1,
    datasetStatus: 'All',
    datasetStartDate: '',
    datasetEndDate: '',
    hasMore: false,
    loadingMore: false
}

export const datasetSlice = createSlice(
    {
        name: "get-dataset",
        initialState,
        reducers: {},
        extraReducers: (builder) => {
            builder
                .addCase(getDatasetThunk.pending, (state, action) => {
                    if (action.meta.arg.page === 1) {
                        state.datasetLoading = true;
                    }
                    else {
                        state.loadingMore = true
                    }
                    state.datasetError = null
                })
                .addCase(getDatasetThunk.fulfilled, (state, action) => {
                    state.datasetLoading = false;
                    state.loadingMore = false;
                    if (action.meta.arg.page === 1 || state.getDataSet === null) {
                        state.getDataSet = action.payload
                    }
                    else {
                        state.getDataSet = {
                            ...action.payload,
                            getDataSet: [...state.getDataSet.getDataSet, ...action.payload.getDataSet]
                        }
                    }

                    state.hasMore = action.payload.hasMore
                    state.datasetPage = action.meta.arg.page

                })
                .addCase(getDatasetThunk.rejected, (state, action) => {
                    state.datasetLoading = false;
                    state.datasetError = action.error.message || 'Something Went Wrong'
                })
        }
    }
)

export const datasetFilterSlice = createSlice(
    {
        name: 'filter-slice',
        initialState,
        reducers: {
            setDatasetPage: (state, action) => {
                state.datasetPage = action.payload
            },
            setDatasetStatus: (state, action) => {
                state.datasetStatus = action.payload
            },
            setDatasetStartDate: (state, action) => {
                state.datasetStartDate = action.payload
            },
            setDatasetEndDate: (state, action) => {
                state.datasetEndDate = action.payload
            },
        }
    }
)

export const datasetReducer = datasetSlice.reducer
export const datasetFIlterReducer = datasetFilterSlice.reducer
export const { setDatasetPage, setDatasetEndDate, setDatasetStartDate, setDatasetStatus } = datasetFilterSlice.actions