import getAuthUser from "@/libs/auth/getAuthUser";
import { AppError } from "@/utils/AppError";
import { NextRequest } from "next/server";
import { UploadCsv } from "../SupabaseService/UploadCSV";
import prisma from "@/libs/db";

export class UploadCsvService {
    static async uploadCSV(request: NextRequest, CSV: File, businessId: string) {
        const user = await getAuthUser(request)

        let csvFile: string | undefined
        if (CSV && CSV.size > 0) {
            const types: Record<string, string> = {
                "image/jpeg": "jpg",
                "image/png": "png",
                "image/webp": "webp",
                "text/csv": "csv",
            };

            const extension = types[CSV.type]

            if (!extension) {
                throw new AppError('File must be jpg, png, webp and csv', 404)
            }

            if (CSV.size > 10 * 1024 * 1024) {
                throw new Error("File size must not exceed 10 MB");
            }

            const buffer = Buffer.from(await CSV.arrayBuffer())

            csvFile = await UploadCsv(
                buffer,
                CSV.type,
                user.userId,
                extension
            )

        }

        if (!csvFile) {
            throw new AppError('CSV file is required', 400)
        }

        const dataSet = await prisma.dataset.create(
            {
                data: {
                    fileName: CSV.name,
                    originalFilePath: csvFile,
                    userId: user.userId,
                    businessId: businessId,
                    status: "PENDING"
                }
            }
        )

        try {
            const response = await fetch(
                `${process.env.PYTHON_API_URL}/process-dataset`,
                {
                    method: 'POST',
                    headers: {
                        "Content-Type": 'application/json'
                    },
                    body: JSON.stringify({
                        datasetId: dataSet.id,
                        filePath: csvFile,
                        callbackUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/webhook/dataset`
                    })
                }
            )

            if (!response.ok) {
                throw new Error('Python Processing failed')
            }
        }
        catch (err) {
            await prisma.dataset.update(
                {
                    where: {
                        id: dataSet.id
                    },
                    data: {
                        status: 'FAILED'
                    }
                }
            )
            throw err
        }

        return dataSet
    }
}