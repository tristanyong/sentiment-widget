import { storage } from '../lib/storage.js'
import { withAuth } from '../lib/auth.js'

/**
 * GET /api/summary
 * Protected: requires valid JWT
 * Returns: { totalSubmissions, averageRating, comments[] }
 */
export const handler = withAuth(async () => {
  try {
    const summary = await storage.getSummary()
    return response(200, summary)
  } catch (err) {
    console.error('summary error:', err)
    return response(500, { error: 'Internal server error.' })
  }
})

function response(statusCode, body) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type,Authorization,X-Api-Key',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS'
    },
    body: JSON.stringify(body)
  }
}
