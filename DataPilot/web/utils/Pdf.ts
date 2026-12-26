/* eslint-disable @typescript-eslint/no-explicit-any */
import PDFDocument from 'pdfkit'
import TeamReport from './TeamReport'
import RevenueReport from './RevenueReport'
import SalesReport from './SalesReport'
import { RevenueReports, TeamReportData } from '@/types/reportType'

export function PdfGenerate(teamReport: TeamReportData | null, revenueReport: RevenueReports | null, reportType: string, startDate: string, endDate: string): Promise<Buffer> {
    return new Promise((resolve, reject) => {
        const doc = new PDFDocument()

        const chunks: Buffer[] = []

        doc.on('data', chunk => chunks.push(chunk))
        doc.on('end', () => resolve(Buffer.concat(chunks)))
        doc.on('error', reject)

        if (startDate !== null || endDate !== null) {
            doc.fontSize(14)
                .font('Helvetica')
                .text(`StartDate ${startDate} - ${endDate === null ? ' OnWard' : `EndDate ${endDate}`}`)
            doc.moveDown(2)
        }



        doc.fontSize(20)
            .font('Helvetica-Bold')
            .text(`${reportType} Report`, { align: 'center' })
        doc.moveDown(2)

        switch (reportType) {
            case 'TEAM':
                TeamReport(doc, teamReport)
                break;

            case 'REVENUE':
                RevenueReport(doc, revenueReport)
                break;

            case 'SALES':
                SalesReport(doc, revenueReport)
                break;
        }

        doc.end()

    })
}