import { getDataSetApi } from "@/services/frontend/datasetApi";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getDatasetThunk = createAsyncThunk(
    '/dataset/get-dataset',
    async ({ businessId, page, status, startDate, endDate }: { businessId: string, page: number, status: string, startDate: string, endDate: string }) => {
        const res = await getDataSetApi(businessId,  page, status, startDate, endDate)
        return res.data
    }
)