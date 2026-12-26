import 'dotenv/config'
import prisma from "@/libs/db";
import { embeddingModel } from "@/libs/embedding.model";
import { randomUUID } from "crypto";


async function backFillEmbedding() {

    const businesses = await prisma.business.findMany()
    const datasets = await prisma.dataset.findMany()
    const reports = await prisma.report.findMany()
    const businessMembers = await prisma.businessMember.findMany({
        select: {
            user: {
                select: {
                    username: true,
                    email: true,
                    id: true
                }
            },
            id:true
        }
    })

    for (const business of businesses) {

        const content = [
            `Name: ${business.name}`,
            `Industry: ${business.industry}`,
            `Description: ${business.description}`
        ].join('\n')

        const embedding = await embeddingModel(content)

        await prisma.$executeRaw`
        INSERT INTO "SearchEmbedding"(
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
        ${business.id},
        ${content},
        ${JSON.stringify(embedding)}::vector(768),
        ${"gemini-embedding-2"},
        NOW(), NOW()
        )

        ON CONFLICT ("businessId")
        DO UPDATE SET
        "content"= EXCLUDED."content",
        "embedding"= EXCLUDED."embedding",
        "embeddingModel"= EXCLUDED."embeddingModel",
        "updatedAt"= NOW() 
        `
    }

    for (const dataset of datasets) {
        const content = [
            `FileName: ${dataset.fileName}`,
            `Status: ${dataset.status}`
        ].join('\n')

        const embedding = await embeddingModel(content)

        await prisma.$executeRaw`
        INSERT INTO "SearchEmbedding"(
        "id",
        "datasetId",
        "content",
        "embedding",
        "embeddingModel",
        "createdAt",
        "updatedAt"
        )
        VALUES (
        ${randomUUID()},
        ${dataset.id},
        ${content},
        ${JSON.stringify(embedding)}::vector(768),
        ${"gemini-embedding-2"},
        NOW(), NOW()
        )

        ON CONFLICT ("datasetId")
        DO UPDATE SET
        "content" = EXCLUDED."content",
        "embedding" = EXCLUDED."embedding",
        "embeddingModel" = EXCLUDED."embeddingModel",
        "updatedAt" = NOW()
        `
    }

    for (const report of reports) {

        const content = [
            `ReportName: ${report.reportName}`,
            `ReportType: ${report.reportType}`,
        ].join('\n')

        const embedding = await embeddingModel(content)

        await prisma.$executeRaw`
        INSERT INTO "SearchEmbedding"(
        "id",
        "reportId",
        "content",
        "embedding",
        "embeddingModel",
        "createdAt",
        "updatedAt"
        )
        VALUES (
        ${randomUUID()},
        ${report.id},
        ${content},
        ${JSON.stringify(embedding)}::vector(768),
        ${"gemini-embedding-2"},
        NOW(), NOW()
        )

        ON CONFLICT ("reportId")
        DO UPDATE SET
        "content" = EXCLUDED."content",
        "embedding" = EXCLUDED."embedding",
        "embeddingModel" = EXCLUDED."embeddingModel",
        "updatedAt" = NOW()
        `
    }

    for (const businessMember of businessMembers) {

        const content = [
            `Username: ${businessMember.user.username}`,
            `Email: ${businessMember.user.email}`,
        ].join('\n')

        const embedding = await embeddingModel(content)

        await prisma.$executeRaw`
        INSERT INTO "SearchEmbedding" (
        "id",
        "businessMemberId",
        "content",
        "embedding",
        "embeddingModel",
        "createdAt",
        "updatedAt"
        )
        VALUES (
        ${randomUUID()},
        ${businessMember.id},
        ${content},
        ${JSON.stringify(embedding)}::vector(768),
        ${"gemini-embedding-2"},
        NOW(), NOW()
        )

        ON CONFLICT ("businessMemberId")
        DO UPDATE SET
        "content" = EXCLUDED."content",
        "embedding" = EXCLUDED."embedding",
        "embeddingModel" = EXCLUDED."embeddingModel",
        "updatedAt" = NOW()
        `
    }

}

backFillEmbedding().catch((err) => console.log(err)).finally(
    async () => {
        await prisma.$disconnect()
    }
)