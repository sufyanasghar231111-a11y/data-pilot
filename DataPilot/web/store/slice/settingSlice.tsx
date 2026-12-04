import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    settingCustomTab: 'General'
}

export const settingCustomTabSlice = createSlice({
    name: "custom-tab",
    initialState,
    reducers:{
        setSettingCustomTab:(state, action) =>{
            state.settingCustomTab = action.payload
        }
    }
})


export const { setSettingCustomTab } = settingCustomTabSlice.actions
export const settingCustomTabReducer = settingCustomTabSlice.reducer