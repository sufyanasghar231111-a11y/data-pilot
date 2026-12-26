import { TeamReportData } from "@/types/reportType";

export default function TeamReportCSV(data: TeamReportData | null): string {
    const rows = [
        ['Team Reports'],
        [],
        ['Business Name', data?.business?.name ?? 'N/A', 'Status', data?.business?.status],
        [],
        ['Total Member', data?.totalUser],
        [],
        ["Username", 'Email', 'Role'],

        ...data?.user.map((elem) =>
            [
                elem?.user?.username,
                elem?.user?.email,
                elem?.user?.role,
            ]
        ) ?? []
    ]

    return rows.map(row => row?.map(value => `"${String(value ?? "").replace(/"/g, '""')}"`).join(','))
        .join("\n")
}