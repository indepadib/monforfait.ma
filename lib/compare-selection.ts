const publicId = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export function parseCompareIds(input: unknown): string[] {
    const ids = typeof input === 'string' ? input.split(',', 12) : Array.isArray(input) ? input.slice(0, 12) : []
    return [...new Set(ids.filter((id): id is string => typeof id === 'string' && publicId.test(id)).map(id => id.toLowerCase()))].slice(0, 3)
}

export function readCompareIds(value: string | null): string[] {
    try { return parseCompareIds(value ? JSON.parse(value) : []) } catch { return [] }
}
