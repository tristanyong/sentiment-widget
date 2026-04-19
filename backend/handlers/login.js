import bcrypt from 'bcryptjs'
import { withAuth } from '../lib/auth.js'
import { UserStorage } from '../lib/strategies/userStorage.js'

const userStorage = new UserStorage()

/**
 * POST /api/login
 * Protected: requires valid API key
 * Body: { username: string, password: string }
 * Returns: { userId: string, username: string }
 */
export const handler = withAuth(async (event) => {
  try {
    const body = JSON.parse(event.body || '{}')
    const { username, password } = body

    if (!username || !password) {
      return response(400, { error: 'Username and password are required.' })
    }

    const user = await userStorage.findByUsername(username)

    const hash = user?.passwordHash || '$2a$10$invalidhashfortimingprotection000000000000000000000'
    const valid = await bcrypt.compare(password, hash)

    if (!user || !valid) {
      return response(401, { error: 'Invalid username or password.' })
    }

    const userId = user.userId || user.userID || user.id || user.username
    return response(200, { userId, username: user.username })
  } catch (err) {
    console.error('login error:', err)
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
