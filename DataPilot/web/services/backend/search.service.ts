import getAuthUser from "@/libs/auth/getAuthUser";
import { NextRequest } from "next/server";
import { CheckBusiness } from "./dataset.service";
import prisma from "@/libs/db";
import { DatasetStatus, ReportType } from "@/app/generated/prisma/enums";
import { embeddingModel } from "@/libs/embedding.model";

export class SearchService {

    static async getSearch(request: NextRequest) {
        const owner = await getAuthUser(request)
        const { searchParams } = new URL(request.url)
        const search = String(searchParams.get('search'))
        const businessId = searchParams.get('businessId')
        const page = Number(searchParams.get('page')) || 1
        const limit = 5

        const skip = (page - 1) * limit

        const searchInput = search.trim().toLowerCase()

        const dataSetStatus = Object.values(DatasetStatus)
        const matchingStatus = dataSetStatus.find(elem => elem.toLowerCase() === searchInput)

        const reportType = Object.values(ReportType)
        const matchingType = reportType.find(elem => elem.toLowerCase() === searchInput)

        const embedding = searchInput ? await embeddingModel(searchInput) : ""


        const [businessMatch, reportMatch, datasetMatch, businessMemberMatch] = await Promise.all([
            searchInput ? prisma.$queryRaw<{ businessId: string, distance: number }[]>
                `
            SELECT
            se."businessId",
            se."embedding" <=> ${JSON.stringify(embedding)}::vector AS distance
            FROM "SearchEmbedding" se
            INNER JOIN "Business" b ON b."id" = se."businessId"
            AND se."businessId" IS NOT NULL
            AND se."embedding" <=> ${JSON.stringify(embedding)}::vector < 0.5
            ORDER BY Distance ASC
            LIMIT ${limit}
            OFFSET ${skip}
        `: []
            ,

            searchInput ? await prisma.$queryRaw<{ reportId: string, distance: number }[]>
                `
            SELECT
            se."reportId",
            se."embedding" <=> ${JSON.stringify(embedding)}::vector AS distance
            FROM "SearchEmbedding" se
            INNER JOIN "Report" r ON r."id" = se."reportId"
            AND se."reportId" IS NOT NULL
            AND se."embedding" <=> ${JSON.stringify(embedding)}::vector < 0.5
            AND (
            ${matchingType ?? null}::"ReportType" IS NULL
            OR r."reportType"= ${matchingType ?? null}::"ReportType"
            )
            ORDER BY Distance ASC
            LIMIT ${limit}
            OFFSET ${skip}
        `: [],

            searchInput ? await prisma.$queryRaw<{ datasetId: string, distance: number }[]>
                `
            SELECT
            se."datasetId",
            se."embedding" <=> ${JSON.stringify(embedding)}::vector AS distance
            FROM "SearchEmbedding" se
            INNER JOIN "Dataset" d ON d."id" = se."datasetId"
            AND se."datasetId" IS NOT NULL
            AND se."embedding" <=> ${JSON.stringify(embedding)}::vector < 0.5
            AND (
            ${matchingStatus ?? null}::"DatasetStatus" IS NULL
            OR d."status"= ${matchingStatus ?? null}::"DatasetStatus"
            )
            ORDER BY Distance ASC
            LIMIT ${limit}
            OFFSET ${skip}
        `: [],
            searchInput ?
                await prisma.$queryRaw<{ businessMemberId: string, distance: number }[]>
                    `
            SELECT
            se."businessMemberId",
            se."embedding" <=> ${JSON.stringify(embedding)}::vector AS distance
            FROM "SearchEmbedding" se
            INNER JOIN "BusinessMember" b ON b."id" = se."businessMemberId"
            AND se."businessMemberId" IS NOT NULL
            AND se."embedding" <=> ${JSON.stringify(embedding)}::vector < 0.5
            ORDER BY Distance ASC
            LIMIT ${limit}
            OFFSET ${skip}
        `: []

        ])


        if (businessId) {
            await CheckBusiness(businessId, owner.userId)

            const [business, dataset, report, businessMember] = await Promise.all([

                prisma.business.findMany(
                    {
                        where: {
                            id: {
                                in: businessMatch.map(elem => elem.businessId),
                            },
                            OR: [
                                {
                                    OwnerId: owner.userId
                                },
                                {
                                    business: {
                                        some: {
                                            userId: owner.userId
                                        }
                                    }
                                }
                            ]
                        },
                        select: {
                            id: true,
                            name: true,
                            description: true,
                            industry: true,
                            createdAt: true,
                            updatedAt: true,
                            status: true,
                            owner: {
                                select: {
                                    id: true,
                                    username: true,
                                    email: true,
                                    pfp: true,
                                }
                            },
                            business: {
                                select: {
                                    id: true,
                                    role: true,
                                    user: {
                                        select: {
                                            id: true,
                                            username: true,
                                            email: true,
                                            pfp: true,
                                        }
                                    }
                                }
                            }
                        },
                    }
                ),

                prisma.dataset.findMany(
                    {
                        where: {
                            businessId: businessId,
                            id: {
                                in: datasetMatch.map(elem => elem.datasetId)
                            }
                        },
                        include: {
                           
                            user: {
                                select: {
                                    id: true,
                                    email: true,
                                    username: true,
                                    pfp: true,
                                    role: true
                                }
                            }
                        },
                        take: limit,
                        skip

                    }
                ),

                prisma.report.findMany(
                    {
                        where: {
                            businessId: businessId,
                            id: {
                                in: reportMatch.map(elem => elem.reportId)
                            }
                        }
                        ,
                        include: {
                            reportOwner: {
                                select: {
                                    id: true,
                                    username: true,
                                    email: true,
                                    pfp: true,
                                    role: true
                                }
                            }
                        },
                        take: limit,
                        skip
                    }
                ),

                prisma.businessMember.findMany(
                    {
                        where: {
                            businessId,
                            id: {
                                in: businessMemberMatch.map(elem => elem.businessMemberId)
                            }
                        },
                        select: {
                            user: {
                                select: {
                                    id: true,
                                    email: true,
                                    username: true,
                                    pfp: true,
                                    createdAt: true,
                                    role: true,
                                }
                            },
                            id: true
                        },
                        take: limit,
                        skip
                    }
                )

            ])

            const orderByBusiness = businessMatch.map(elem => business.find(item => item.id === elem.businessId))
                .filter(elem => elem !== undefined)

            const orderByDataSet = datasetMatch.map(elem => dataset.find(item => item.id === elem.datasetId))
                .filter(elem => elem !== undefined)

            const orderByReport = reportMatch.map(elem => report.find(item => item.id === elem.reportId))
                .filter(elem => elem !== undefined)

            const orderByMember = businessMemberMatch.map(elem => businessMember.find(item => item.id === elem.businessMemberId))
                .filter(elem => elem !== undefined)

            const searchData = [
                ...(orderByBusiness.map((elem) => ({
                    ...elem,
                    types: 'business',
                    distance: businessMatch.find(match => match.businessId === elem.id)?.distance ?? Infinity
                }))),
                ...(orderByDataSet.map((elem) => ({
                    ...elem,
                    types: 'dataset',
                    distance: datasetMatch.find(match => match.datasetId === elem.id)?.distance ?? Infinity
                }))),
                ...(orderByReport.map((elem) => ({
                    ...elem,
                    types: 'report',
                    distance: reportMatch.find(match => match.reportId === elem.id)?.distance ?? Infinity
                }))),
                ...(orderByMember.map((elem) => ({
                    ...elem,
                    types: 'businessMember',
                    distance: businessMemberMatch.find(match => match.businessMemberId === elem.id)?.distance ?? Infinity
                }))),
            ].sort((a, b) => a.distance - b.distance)

            return searchData

        }
        else {


            const findBusinesses = await prisma.business.findMany(
                {
                    where: {
                        OR: [
                            {
                                OwnerId: owner.userId
                            },
                            {
                                business: {
                                    some: {
                                        userId: owner.userId
                                    }
                                }
                            }
                        ]
                    },
                    select: {
                        id: true
                    }
                }
            )

            const businessId = findBusinesses.map(elem => elem.id)

            const [business, dataset, report, businessMember] = await Promise.all([

                prisma.business.findMany(
                    {
                        where: {
                            id: {
                                in: businessMatch.map(elem => elem.businessId)
                            },

                            OR: [
                                {
                                    OwnerId: owner.userId
                                },
                                {
                                    business: {
                                        some: {
                                            userId: owner.userId
                                        }
                                    }
                                }
                            ]

                        },
                        select: {
                            id: true,
                            name: true,
                            description: true,
                            industry: true,
                            createdAt: true,
                            updatedAt: true,
                            status: true,
                            owner: {
                                select: {
                                    id: true,
                                    username: true,
                                    email: true,
                                    pfp: true,
                                }
                            },
                            business: {
                                select: {
                                    id: true,
                                    role: true,
                                    user: {
                                        select: {
                                            id: true,
                                            username: true,
                                            email: true,
                                            pfp: true,
                                        }
                                    }
                                }
                            }
                        },
                        take: limit,
                        skip
                    }
                ),

                prisma.dataset.findMany(
                    {
                        where: {
                            businessId: {
                                in: businessId
                            },
                            id: {
                                in: datasetMatch.map(elem => elem.datasetId)
                            }
                        },
                        include: {
                            
                            user: {
                                select: {
                                    id: true,
                                    email: true,
                                    username: true,
                                    pfp: true,
                                    role: true
                                }
                            }
                        }
                        ,
                        take: limit,
                        skip
                    }
                ),

                prisma.report.findMany(
                    {
                        where: {
                            businessId: {
                                in: businessId
                            },
                            id: {
                                in: reportMatch.map(elem => elem.reportId)
                            }
                        }
                        ,
                        include: {
                            reportOwner: {
                                select: {
                                    id: true,
                                    username: true,
                                    email: true,
                                    pfp: true,
                                    role: true
                                }
                            }
                        },
                        take: limit,
                        skip
                    }
                ),

                prisma.businessMember.findMany(
                    {
                        where: {
                            businessId: {
                                in: businessId
                            },
                            id: {
                                in: businessMemberMatch.map(elem => elem.businessMemberId)
                            }
                        },
                        select: {
                            user: {
                                select: {
                                    id: true,
                                    email: true,
                                    username: true,
                                    pfp: true,
                                    createdAt: true,
                                    role: true,
                                }
                            },
                            id: true
                        }
                        ,
                        take: limit,
                        skip
                    }
                )

            ])

            const orderByBusiness = businessMatch.map(elem => business.find(item => item.id === elem.businessId))
                .filter(elem => elem !== undefined)

            const orderByDataSet = datasetMatch.map(elem => dataset.find(item => item.id === elem.datasetId))
                .filter(elem => elem !== undefined)

            const orderByReport = reportMatch.map(elem => report.find(item => item.id === elem.reportId))
                .filter(elem => elem !== undefined)

            const orderByMember = businessMemberMatch.map(elem => businessMember.find(item => item.id === elem.businessMemberId))
                .filter(elem => elem !== undefined)

            const searchData = [
                ...(orderByBusiness.map((elem) => ({
                    ...elem,
                    types: 'business',
                    distance: businessMatch.find(match => match.businessId === elem.id)?.distance ?? Infinity
                }))),
                ...(orderByDataSet.map((elem) => ({
                    ...elem,
                    types: 'dataset',
                    distance: datasetMatch.find(match => match.datasetId === elem.id)?.distance ?? Infinity
                }))),
                ...(orderByReport.map((elem) => ({
                    ...elem,
                    types: 'report',
                    distance: reportMatch.find(match => match.reportId === elem.id)?.distance ?? Infinity
                }))),
                ...(orderByMember.map((elem) => ({
                    ...elem,
                    types: 'businessMember',
                    distance: businessMemberMatch.find(match => match.businessMemberId === elem.id)?.distance ?? Infinity
                }))),
            ].sort((a, b) => a.distance - b.distance)


            return searchData


        }

    }

}