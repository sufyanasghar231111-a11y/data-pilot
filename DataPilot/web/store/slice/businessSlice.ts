import { createSlice } from "@reduxjs/toolkit";
import { singleBusinessThunk } from "../thunk/businessThunk";
import { AllBusiness } from "@/contexts/BusinessContext";

type InitialState = {
    singleBusiness: AllBusiness | null;
    singleLoading: boolean
    singleError: null | string;
    addAnalyst: boolean;
    businessCreateModal: boolean;
    updateBusinessModal: boolean
}

const initialState: InitialState = {
    singleBusiness: null,
    singleLoading: false,
    singleError: null,
    addAnalyst: false,
    businessCreateModal: false,
    updateBusinessModal: false
}

export const singleBusinessSlice = createSlice({
    name: 'single-business',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(singleBusinessThunk.pending, (state) => {
                state.singleLoading = true;
                state.singleError = null
            })
            .addCase(singleBusinessThunk.fulfilled, (state, action) => {
                state.singleLoading = false;
                state.singleBusiness = action.payload
            })
            .addCase(singleBusinessThunk.rejected, (state, action) => {
                state.singleLoading = false;
                state.singleError = action.error.message || "Something went wrong"
            })

    }
})

export const addAnalystSlice = createSlice({
    name: "add-analyst",
    initialState,
    reducers: {
        setAddAnalyst: (state, action) => {
            state.addAnalyst = action.payload
        }
    }
})

export const businessCreateSlice = createSlice({
    name: "create-business",
    initialState,
    reducers: {
        setBusinessCreateModal: (state, action) => {
            state.businessCreateModal = action.payload
        }
    }
})

export const updateBusinessModalSlice = createSlice({
    name: "create-business",
    initialState,
    reducers: {
        setUpdateBusinessModal: (state, action) => {
            state.updateBusinessModal = action.payload
        }
    }
})

export const { setAddAnalyst } = addAnalystSlice.actions
export const { setBusinessCreateModal } = businessCreateSlice.actions
export const { setUpdateBusinessModal } = updateBusinessModalSlice.actions
export const singleBusinessReducer = singleBusinessSlice.reducer
export const addAnalystReducer = addAnalystSlice.reducer
export const businessCreateReducer = businessCreateSlice.reducer
export const updateBusinessModalReducer = updateBusinessModalSlice.reducer