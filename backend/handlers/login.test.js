import { describe, it, expect, vi, beforeEach } from 'vitest'
import bcrypt from 'bcryptjs'

vi.mock('../lib/strategies/userStorage.js', () => ({
  UserStorage: vi.fn().mockImplementation(() => ({
    findByUsername: vi.fn()
  }))
}))

vi.mock('../lib/auth.js', () => ({
  withAuth: (fn) => fn
}))

import { handler } from './login.js'
import { UserStorage } from '../lib/strategies/userStorage.js'

describe('POST /api/login', () => {
  let findByUsername

  beforeEach(() => {
    vi.clearAllMocks()
    findByUsername = UserStorage.mock.results[0]?.value.findByUsername
  })

  it('returns 400 if username or password missing', async () => {
    const event = { body: JSON.stringify({ username: 'alice' }) }
    const res = await handler(event)
    expect(res.statusCode).toBe(400)
  })

  it('returns 401 if user not found', async () => {
    findByUsername.mockResolvedValue(null)
    const event = { body: JSON.stringify({ username: 'nobody', password: 'wrong' }) }
    const res = await handler(event)
    expect(res.statusCode).toBe(401)
  })

  it('returns 401 if password is incorrect', async () => {
    const hash = await bcrypt.hash('correctpassword', 10)
    findByUsername.mockResolvedValue({ username: 'alice', passwordHash: hash })
    const event = { body: JSON.stringify({ username: 'alice', password: 'wrongpassword' }) }
    const res = await handler(event)
    expect(res.statusCode).toBe(401)
  })

  it('returns 200 with user info on valid credentials', async () => {
    const hash = await bcrypt.hash('secret', 10)
    findByUsername.mockResolvedValue({ username: 'alice', passwordHash: hash, userId: 'user-1' })
    const event = { body: JSON.stringify({ username: 'alice', password: 'secret' }) }
    const res = await handler(event)
    expect(res.statusCode).toBe(200)
    expect(JSON.parse(res.body)).toEqual({ userId: 'user-1', username: 'alice' })
  })
})
