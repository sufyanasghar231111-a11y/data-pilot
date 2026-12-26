
import { RevenueReports } from "@/types/reportType";

export default function RevenueReport(doc: PDFKit.PDFDocument, data: RevenueReports | null) {

    doc.fontSize(16)
        .font('Helvetica-Bold')
        .text('Revenue Report')

    doc.moveDown()

    if (!data) {
        doc.text('No revenue data available')
        return
    }

    data.forEach((revenue, index) => {
        doc.text(`Rs ${revenue.revenue || 0}`)
    })

}