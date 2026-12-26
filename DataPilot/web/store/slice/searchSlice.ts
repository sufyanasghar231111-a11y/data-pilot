import { createSlice } from "@reduxjs/toolkit";

type InitialState = {
    searchModal: boolean,
    page: number
}

const initialState: InitialState = {
    searchModal: false,
    page: 1
}

export const SearchModalSlice = createSlice(
    {
        name: 'search-modal',
        initialState,
        reducers: {
            setSearchModal: (state, action) => {
                state.searchModal = action.payload
            },
            setPage: (state, action) => {
                state.page = action.payload
            }
        }
    }
)

export const { setSearchModal, setPage } = SearchModalSlice.actions
export const SearchModalReducer = SearchModalSlice.reducer