import { withAuth } from '../lib/auth.js'

/**
 * POST /api/logout
 * Protected: requires valid JWT
 *
 * JWT is stateless so logout is handled client-side by dropping the token.
 * This endpoint exists to:
 *  1. Validate the token is still valid before confirming logout
 *  2. Provide a clear server-side logout contract for future extension
 *     (e.g. token blocklist / session revocation if needed later)
 */
export const handler = withAuth(async (_event, user) => {
  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type,Authorization,X-Api-Key',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS'
    },
    body: JSON.stringify({ message: `Goodbye, ${user.username}.` })
  }
})
