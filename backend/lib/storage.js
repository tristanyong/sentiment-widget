/**
 * Storage Interface (contract)
 *
 * Any storage strategy must implement these two methods:
 *   - saveSubmission({ rating, comment }) → Promise<void>
 *   - getSummary() → Promise<{ totalSubmissions, averageRating, comments[] }>
 *
 * Swap strategies by setting STORAGE_STRATEGY env var:
 *   STORAGE_STRATEGY=memory   → in-memory (no DB, state resets on Lambda cold start)
 *   STORAGE_STRATEGY=dynamodb → DynamoDB (persistent, default)
 */

import { MemoryStorage } from './strategies/memoryStorage.js'
import { DynamoStorage } from './strategies/dynamoStorage.js'

function createStorage() {
  const strategy = process.env.STORAGE_STRATEGY || 'dynamodb'

  switch (strategy) {
    case 'memory':
      console.log('[storage] Using in-memory storage')
      return new MemoryStorage()
    case 'dynamodb':
      console.log('[storage] Using DynamoDB storage')
      return new DynamoStorage()
    default:
      throw new Error(`Unknown STORAGE_STRATEGY: "${strategy}". Use "memory" or "dynamodb".`)
  }
}

// Singleton — one storage instance per Lambda container lifecycle
export const storage = createStorage()
