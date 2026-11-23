
export function Names({ username }: { username?: string }) {

    const words = username?.trim().split(/\s+/).filter(Boolean) ?? []

    const name = words.length ? (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : '')).toUpperCase() : ''
    return name
}