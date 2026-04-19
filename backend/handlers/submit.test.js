import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock the storage singleton before importing the handler
vi.mock('../lib/storage.js', () => ({
  storage: {
    saveSubmission: vi.fn()
  }
}))

import { handler } from './submit.js'
import { storage } from '../lib/storage.js'

describe('POST /api/submit', () => {
  beforeEach(() => vi.clearAllMocks())

  it('returns 400 if rating is missing', async () => {
    const event = { body: JSON.stringify({ comment: 'hello' }) }
    const res = await handler(event)
    expect(res.statusCode).toBe(400)
    expect(JSON.parse(res.body).error).toMatch(/rating/i)
  })

  it('returns 400 if rating is out of range', async () => {
    const event = { body: JSON.stringify({ rating: 6 }) }
    const res = await handler(event)
    expect(res.statusCode).toBe(400)
  })

  it('returns 200 and saves on valid input', async () => {
    storage.saveSubmission.mockResolvedValue({})
    const event = { body: JSON.stringify({ rating: 4, comment: 'great' }) }
    const res = await handler(event)
    expect(res.statusCode).toBe(200)
    expect(storage.saveSubmission).toHaveBeenCalledWith({ rating: 4, comment: 'great' })
  })

  it('returns 500 if storage throws', async () => {
    storage.saveSubmission.mockRejectedValue(new Error('Storage error'))
    const event = { body: JSON.stringify({ rating: 3 }) }
    const res = await handler(event)
    expect(res.statusCode).toBe(500)
  })
})
