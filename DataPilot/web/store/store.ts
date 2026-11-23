import { configureStore } from "@reduxjs/toolkit"
import { addAnalystReducer, businessCreateReducer, singleBusinessReducer, updateBusinessModalReducer } from "./slice/businessSlice"
export const makeStore = () => {
    return configureStore({
        reducer: {
            singleBusiness: singleBusinessReducer,
            addAnalyst: addAnalystReducer,
            businessCreateModal: businessCreateReducer,
            updateBusinessModal: updateBusinessModalReducer
        }
    })
}

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']