
type Date = {
    time: string,
    timeZone: string,
    dateFormat: string

}

export function TimeAgo({ time, timeZone, dateFormat }: Date) {
    const date = new Date(time)

    const format = new Intl.DateTimeFormat("en-GB", {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        timeZone
    }).formatToParts(date)

    const day = format.find(p => p.type === 'day')?.value ?? ''
    const month = format.find(p => p.type === 'month')?.value ?? ''
    const year = format.find(p => p.type === 'year')?.value ?? ''

    switch (dateFormat) {
        case "YYYY-MM-DD":
            return `${year}-${month}-${day}`

        case "MM-DD-YYYY":
            return `${month}-${day}-${year}`

        case "DD-MMM-YYYY":
            {
                const monthName = new Intl.DateTimeFormat("en-GB", {
                    month: 'short',
                    timeZone
                }).format(date)
                return `${day}-${monthName}-${year}`
            }

        case "MMM DD, YYYY":
            {
                const monthName = new Intl.DateTimeFormat("en-GB", {
                    month: 'short',
                    timeZone
                }).format(date)
                return `${monthName} ${day}, ${year}`
            }

        case "DD-MM-YYYY":
        default:
            return `${day}-${month}-${year}`
    }

}

export function MinHour({ time, timeZone }: { time: string, timeZone: string }) {

    const convert = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone
    }).format(new Date(time))
    return convert
}