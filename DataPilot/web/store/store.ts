import { configureStore } from "@reduxjs/toolkit"
import { addAnalystReducer, aiCustomTabReducer, businessCreateReducer, searchInputReducer, singleBusinessReducer, updateBusinessModalReducer } from "./slice/businessSlice"
import { settingCustomTabReducer } from "./slice/settingSlice"
import { recentActivityReducer } from "./slice/recentActivity"
import { deleteTeamReducer, getTeamReducer, openDeleteReducer, openDetailReducer } from "./slice/teamSlice"
import { filterReportReducer, generateReportReducer, inputFieldReducer, quickLoaderReducer, reportDeleteReducer, reportReducer, reportStatusReducer } from "./slice/ReportSlice"
import { datasetFIlterReducer, datasetReducer } from "./slice/dataSetSlice"
import { SearchModalReducer } from "./slice/searchSlice"
export const makeStore = () => {
    return configureStore({
        reducer: {
            singleBusiness: singleBusinessReducer,
            addAnalyst: addAnalystReducer,
            businessCreateModal: businessCreateReducer,
            updateBusinessModal: updateBusinessModalReducer,
            settingCustomTab: settingCustomTabReducer,
            aiCustomTab: aiCustomTabReducer,
            recentActivity: recentActivityReducer,
            teamMember: getTeamReducer,
            deleteModal: openDeleteReducer,
            openDetail: openDetailReducer,
            deleteTeam: deleteTeamReducer,
            getReport: reportReducer,
            generateReport: generateReportReducer,
            inputField: inputFieldReducer,
            reportStatus: reportStatusReducer,
            deleteReport: reportDeleteReducer,
            quickLoader: quickLoaderReducer,
            reportFilter: filterReportReducer,
            getDataset: datasetReducer,
            datasetFilter: datasetFIlterReducer,
            searchInput: searchInputReducer,
            searchModal: SearchModalReducer
        }
    })
}

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']