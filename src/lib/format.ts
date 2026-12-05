export function formatPeriod(period: string[] | string | undefined): string {
  if (!period) return ''
  if (Array.isArray(period)) {
    const [start, end] = period
    if (!start && !end) return ''
    if (!end || end === start) return start ?? end
    return `${start} to ${end}`
  }
  return period
}

export function joinMeta(parts: Array<string | undefined>): string {
  return parts.filter((part): part is string => Boolean(part && part.trim())).join(' | ')
}

export function joinIssuer(name: string, issuer?: string): string {
  return issuer ? `${name}, ${issuer}` : name
}
