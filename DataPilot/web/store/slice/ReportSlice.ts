import { createSlice } from "@reduxjs/toolkit";
import { deleteReportThunk, generateReportThunk, reportStatusThunk, reportThunk } from "../thunk/reportThunk";
import { ReportType } from "@/types/reportType";

type InitialState = {
    getReport: ReportType | null
    reportLoading: boolean,
    reportError: null | string,
    generateLoading: boolean,
    generateError: null | string,
    reportName: string,
    reportType: string,
    format: string,
    openModal: boolean,
    getStatus: {
        status: string,
        fileUrl: string
    } | null,
    reportStatus: string,
    page: number,
    hasMore: boolean,
    loadingMore: boolean,
    deleteLoading: boolean,
    deleteError: null | string,
    quickLoader: boolean,
    revenueLoader: boolean,
    reportSearch: string,
    reportTypeFilter: string,
    reportFormat: string

}

const initialState: InitialState = {
    getReport: null,
    reportLoading: false,
    reportError: null,
    generateLoading: false,
    generateError: null,
    reportName: '',
    reportType: '',
    format: '',
    openModal: false,
    getStatus: null,
    reportStatus: '',
    page: 1,
    hasMore: true,
    loadingMore: false,
    deleteLoading: false,
    deleteError: null,
    quickLoader: false,
    revenueLoader: false,
    reportSearch: '',
    reportTypeFilter: '',
    reportFormat: ''
}

export const reportSlice = createSlice(
    {
        name: "report-get",
        initialState,
        reducers: {},
        extraReducers: (builder) => {
            builder
                .addCase(reportThunk.pending, (state, action) => {
                    if (action.meta.arg.page === 1) {
                        state.reportLoading = true;
                    } else {
                        state.loadingMore = true
                    }
                    state.reportError = null
                })
                .addCase(reportThunk.fulfilled, (state, action) => {
                    state.reportLoading = false;
                    state.loadingMore = false

                    const payload = action.payload
                    const existingReport = state.getReport

                    if (action.meta.arg.page === 1 || existingReport === null) {
                        state.getReport = payload
                    }
                    else {
                        state.getReport = {
                            ...payload,
                            getReport: [...existingReport.getReport, ...payload.getReport]
                        }
                    }

                    state.hasMore = payload.hasMore
                    state.page = action.meta.arg.page

                })
                .addCase(reportThunk.rejected, (state, action) => {
                    state.reportLoading = false;
                    state.loadingMore = false
                    state.reportError = action.error.message || "Something Went Wrong"
                })
                .addCase(generateReportThunk.fulfilled, (state, action) => {
                    state.generateLoading = false;
                    if (state.getReport?.getReport) {
                        state.getReport?.getReport.unshift(action.payload)
                        state.getReport.totalReport += 1
                    }
                })
                .addCase(reportStatusThunk.fulfilled, (state, action) => {
                    if (!state.getReport) return

                    const index = state.getReport.getReport.findIndex(report => report.id === action.payload.id)

                    if (index !== -1) {
                        state.getReport.getReport[index] = {
                            ...state.getReport.getReport[index],
                            ...action.payload
                        }
                    }
                })
                .addCase(deleteReportThunk.fulfilled, (state, action) => {
                    state.deleteLoading = false
                    if (state.getReport?.getReport) {
                        state.getReport.getReport = state.getReport?.getReport.filter(elem => elem.id !== action.payload.id)
                    }
                })
        }
    }
)

export const generateReport = createSlice(
    {
        name: "generate-report",
        initialState,
        reducers: {
            setReportStatus: (state, action) => {
                state.reportStatus = action.payload
            }
        },
        extraReducers: (builder) => {
            builder
                .addCase(generateReportThunk.pending, (state) => {
                    state.generateLoading = true;
                    state.generateError = null;
                    state.reportStatus = 'Generating'

                })
                .addCase(generateReportThunk.fulfilled, (state, action) => {
                    state.generateLoading = false;
                    // if (state.getReport?.getReport) {
                    //     state.getReport?.getReport.unshift(action.payload)
                    //     state.getReport.totalReport += 1
                    // }

                    state.reportStatus = 'Successful'

                })
                .addCase(generateReportThunk.rejected, (state, action) => {
                    state.generateLoading = false;
                    state.generateError = action.error.message || 'Something Went Wrong';
                    state.reportStatus = 'Failed'
                })
        }
    }
)

export const inputFieldSlice = createSlice(
    {
        name: "input-field-slice",
        initialState,
        reducers: {
            setReportName: (state, action) => {
                state.reportName = action.payload
            },
            setReportType: (state, action) => {
                state.reportType = action.payload
            },
            setFormat: (state, action) => {
                state.format = action.payload
            },
            setOpenModal: (state, action) => {
                state.openModal = action.payload
            }
        }
    }
)

export const reportStatusSlice = createSlice(
    {
        name: "report-status",
        initialState,
        reducers: {},
        extraReducers: (builder) => {
            builder
                .addCase(reportStatusThunk.pending, (state) => {
                })
                .addCase(reportStatusThunk.fulfilled, (state, action) => {
                    state.getStatus = action.payload
                })
                .addCase(reportStatusThunk.rejected, (state) => {
                })
        }
    }
)

export const reportDeleteSlice = createSlice(
    {
        name: 'delete-report',
        initialState,
        reducers: {},
        extraReducers: (builder) => {
            builder
                .addCase(deleteReportThunk.pending, (state) => {
                    state.deleteLoading = true;
                    state.deleteError = null
                })
                .addCase(deleteReportThunk.fulfilled, (state, action) => {
                    state.deleteLoading = false
                    if (state.getReport?.getReport) {
                        state.getReport.getReport = state.getReport?.getReport.filter(elem => elem.id !== action.payload.id)
                    }
                })
                .addCase(deleteReportThunk.rejected, (state, action) => {
                    state.deleteLoading = false
                    state.deleteError = action.error.message || 'Something Went Wrong'
                })
        }
    }
)

export const quickLoaderSlice = createSlice(
    {
        name: 'quick-action',
        initialState,
        reducers: {
            setQuickLoader: (state, action) => {
                state.quickLoader = action.payload
            },
            setRevenueLoader: (state, action) => {
                state.revenueLoader = action.payload
            }
        }
    }
)

export const filterReportSlice = createSlice(
    {
        name: 'quick-action',
        initialState,
        reducers: {
            setReportSearch: (state, action) => {
                state.reportSearch = action.payload
            },

            setReportTypeFilter: (state, action) => {
                state.reportTypeFilter = action.payload
            },

            setReportFormat: (state, action) => {
                state.reportFormat = action.payload
            },

        }
    }
)


export const reportReducer = reportSlice.reducer
export const generateReportReducer = generateReport.reducer
export const { setFormat, setReportName, setReportType, setOpenModal } = inputFieldSlice.actions
export const inputFieldReducer = inputFieldSlice.reducer
export const reportStatusReducer = reportStatusSlice.reducer
export const { setReportStatus } = generateReport.actions
export const reportDeleteReducer = reportDeleteSlice.reducer
export const quickLoaderReducer = quickLoaderSlice.reducer
export const { setQuickLoader, setRevenueLoader } = quickLoaderSlice.actions
export const filterReportReducer = filterReportSlice.reducer
export const { setReportFormat, setReportSearch, setReportTypeFilter } = filterReportSlice.actions