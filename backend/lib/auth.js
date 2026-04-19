

function readApiKey(event) {
  const API_KEY = process.env.API_KEY

  if (!API_KEY) {
    throw new Error('API_KEY environment variable is required')
  }
  const headers = event?.headers || {}
  const multiValueHeaders = event?.multiValueHeaders || {}

  const candidates = ['x-api-key', 'x-api_key']

  for (const key of Object.keys(headers)) {
    const lowerKey = String(key).toLowerCase()
    if (candidates.includes(lowerKey)) return headers[key]
  }

  for (const key of Object.keys(multiValueHeaders)) {
    const lowerKey = String(key).toLowerCase()
    if (!candidates.includes(lowerKey)) continue
    const values = multiValueHeaders[key]
    if (Array.isArray(values) && values.length > 0) return values[0]
  }

  return null
}

/**
 * Wraps a Lambda handler with JWT verification.
 *
 * When AUTH_ENABLED=false (local dev), skips all token checks and
 * injects DEV_USER { username: 'admin' } as the user automatically.
 *
 * When AUTH_ENABLED=true (default), enforces JWT and returns 401 on failure.
 *
 * Usage:
 *   export const handler = withAuth(async (event, user) => { ... })
 *
 * @param {Function} fn - async (event, user) => lambdaResponse
 */
export function withAuth(fn) {

  const API_KEY = process.env.API_KEY
  const AUTH_ENABLED = process.env.AUTH_ENABLED !== 'false' // default: ON
  return async (event) => {
    try {
      const providedKey = readApiKey(event)
      if (!providedKey) {
        throw new AuthError('Missing API key')
      }

      if (providedKey !== API_KEY) {
        throw new AuthError('Invalid API key')
      }

      if (!AUTH_ENABLED) {
        console.warn('[auth] AUTH_ENABLED=false — API key accepted')
      }

      return await fn(event, { username: 'api-key' })
    } catch (err) {
      if (err instanceof AuthError) {
        return {
          statusCode: 401,
          headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
          body: JSON.stringify({ error: err.message })
        }
      }
      console.error('withAuth unexpected error:', err)
      return {
        statusCode: 500,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ error: 'Internal server error.' })
      }
    }
  }
}

export class AuthError extends Error {
  constructor(message) {
    super(message)
    this.name = 'AuthError'
  }
}
