import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('../lib/storage.js', () => ({
  storage: {
    getSummary: vi.fn()
  }
}))

import { handler } from './summary.js'
import { storage } from '../lib/storage.js'

describe('GET /api/summary', () => {
  beforeEach(() => vi.clearAllMocks())

  it('returns 200 with summary data', async () => {
    const mockSummary = { totalSubmissions: 3, averageRating: '3.7', comments: ['Great!'] }
    storage.getSummary.mockResolvedValue(mockSummary)
    const res = await handler()
    expect(res.statusCode).toBe(200)
    expect(JSON.parse(res.body)).toEqual(mockSummary)
  })

  it('returns 500 if storage throws', async () => {
    storage.getSummary.mockRejectedValue(new Error('Storage error'))
    const res = await handler()
    expect(res.statusCode).toBe(500)
  })
})
