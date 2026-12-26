import 'dotenv/config'
import prisma from "@/libs/db";
import { embeddingModel } from "@/libs/embedding.model";
import { Worker } from "bullmq";
import { randomUUID } from "crypto";
import redis from '@/libs/redis';

type BusinessType = {
    content: string,
    businessId: string
}

export const businessWorker = new Worker<BusinessType>('business-creation',
    async (job) => {

        const { content, businessId } = job.data

        console.log(job.data)

        try {

            const embedding = await embeddingModel(content)

            await prisma.$executeRaw`
            INSERT INTO "SearchEmbedding" (
            "id",
            "businessId",
            "content",
            "embedding",
            "embeddingModel",
            "createdAt",
            "updatedAt"
            )
            VALUES(
            ${randomUUID()},
            ${businessId},
            ${content},
            ${JSON.stringify(embedding)}::vector(768),
            ${"gemini-embedding-2"},
            NOW(), NOW()
            )
            `
        }
        catch (err) {
            throw new Error('Failed to generate Embedding')
        }
    },
    {
        connection: redis
    }
)