import { createSlice } from "@reduxjs/toolkit";
import { singleBusinessThunk } from "../thunk/businessThunk";
import { AllBusiness } from "@/contexts/BusinessContext";

type InitialState = {
    singleBusiness: AllBusiness | null;
    singleLoading: boolean
    singleError: null | string;
    addAnalyst: boolean;
    businessCreateModal: boolean;
    updateBusinessModal: boolean;
    aiCustomTab: string,
    searchInput: string
}

const initialState: InitialState = {
    singleBusiness: null,
    singleLoading: false,
    singleError: null,
    addAnalyst: false,
    businessCreateModal: false,
    updateBusinessModal: false,
    aiCustomTab: 'AI Insights',
    searchInput: ''
}

export const singleBusinessSlice = createSlice({
    name: 'single-business',
    initialState,
    reducers: {
        setSingleBusiness: (state, action) => {
            state.singleBusiness = action.payload
        }
    },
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

export const aiCustomTab = createSlice({
    name: 'ai-tab',
    initialState,
    reducers: {
        setAiCustomTab: (state, action) => {
            state.aiCustomTab = action.payload
        }
    }
})

export const searchInputSlice = createSlice({
    name: 'search-input',
    initialState,
    reducers: {
        setSearchInput: (state, action) => {
            state.searchInput = action.payload
        }
    }
})

export const { setAddAnalyst } = addAnalystSlice.actions
export const { setBusinessCreateModal } = businessCreateSlice.actions
export const { setUpdateBusinessModal } = updateBusinessModalSlice.actions
export const { setAiCustomTab } = aiCustomTab.actions
export const { setSingleBusiness } = singleBusinessSlice.actions
export const { setSearchInput } = searchInputSlice.actions
export const singleBusinessReducer = singleBusinessSlice.reducer
export const addAnalystReducer = addAnalystSlice.reducer
export const businessCreateReducer = businessCreateSlice.reducer
export const updateBusinessModalReducer = updateBusinessModalSlice.reducer
export const aiCustomTabReducer = aiCustomTab.reducer
export const searchInputReducer = searchInputSlice.reducer