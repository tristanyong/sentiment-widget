import { storage } from '../lib/storage.js'
import { withAuth } from '../lib/auth.js'

/**
 * POST /api/submit
 * Protected: requires valid API key
 * Body: { rating: number, comment?: string, userID?: string }
 */
export const handler = withAuth(async (event) => {
  try {
    const body = JSON.parse(event.body || '{}')
    const { rating, comment, userID } = body

    if (!rating || rating < 1 || rating > 5) {
      return response(400, { error: 'Rating must be between 1 and 5.' })
    }

    await storage.saveSubmission({ rating, comment, userID })
    return response(200, { message: 'Submission saved.' })
  } catch (err) {
    console.error('submit error:', err)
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
