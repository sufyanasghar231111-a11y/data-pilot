import { getSingleBusinessApi } from "@/services/frontend/businessApi";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const singleBusinessThunk = createAsyncThunk(
    '/owner/single-business',
    async (conversationId: string) => {
        const res = await getSingleBusinessApi(conversationId)
        return res.data.singleBusiness
    }
)