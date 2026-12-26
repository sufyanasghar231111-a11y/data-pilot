
import { TeamReportData } from "@/types/reportType"

export default function TeamReport(doc: PDFKit.PDFDocument, teamReport: TeamReportData | null) {

    doc.fontSize(16).text('Business Overview')

    doc.moveDown()

    doc.fontSize(11)
        .font("Helvetica")
        .text(`Business Name: ${teamReport?.business?.name ?? "N/A"}`)
        .text(`Description: ${teamReport?.business?.description ?? "N/A"}`)
        .text(`Status: ${teamReport?.business?.status ?? "N/A"}`);

    doc.moveDown()

    doc.fontSize(15).font('Helvetica-Bold').text('Team Information')

    doc.moveDown(0.5)

    doc.fontSize(11)
        .font("Helvetica")
        .text(`Total Member:${teamReport?.totalUser}`)
        .text(`Active Member: 10`)
        .text(`Pending Invitation:${teamReport?.invitation}`)

    doc.moveDown()

    doc.fontSize(16).font("Helvetica-Bold").text("Team Members");

    teamReport?.user.forEach((member, index: number) => {
        doc.moveDown(0.5)

        doc.fontSize(11)
            .font("Helvetica")
            .text(`${index + 1}. ${member.user.username}`)
            .text(`Email: ${member.user.email}`)
            .text(`Role: ${member.user.role}`)
    })

}