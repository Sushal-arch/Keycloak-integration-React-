export interface DecodedJwt { header: Record<string, unknown>; payload: Record<string, unknown>; signature: string; raw: string }

function decodePart(value: string) {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/')
  const padded = normalized.padEnd(normalized.length + ((4 - normalized.length % 4) % 4), '=')
  return JSON.parse(decodeURIComponent([...atob(padded)].map(char => `%${char.charCodeAt(0).toString(16).padStart(2, '0')}`).join('')))
}

export function decodeJwt(token: string): DecodedJwt {
  const [encodedHeader, encodedPayload, signature = ''] = token.trim().split('.')
  if (!encodedHeader || !encodedPayload) throw new Error('JWT must contain a header and payload')
  return { header: decodePart(encodedHeader), payload: decodePart(encodedPayload), signature, raw: token }
}

export function formatJwtTime(value: unknown) {
  if (typeof value !== 'number') return '—'
  return new Date(value * 1000).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })
}
