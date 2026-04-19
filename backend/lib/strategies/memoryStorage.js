/**
 * MemoryStorage
 *
 * Stores submissions in a local array — no database required.
 * State lives in the Lambda container; resets on cold start or redeployment.
 *
 * Good for: local development, demos, frontend-only testing
 * Not for:  production (data is not persisted)
 */
export class MemoryStorage {
  constructor() {
    this._submissions = []
  }

  /**
   * @param {{ rating: number, comment: string, userID?: string }} item
   * @returns {Promise<void>}
   */
  async saveSubmission({ rating, comment, userID }) {
    this._submissions.push({
      sentimentID: crypto.randomUUID(),
      rating: Number(rating),
      comment: comment || '',
      userID: userID || '',
      createdAt: new Date().toISOString()
    })
  }

  /**
   * @returns {Promise<{ totalSubmissions: number, averageRating: string, comments: string[] }>}
   */
  async getSummary() {
    const items = this._submissions
    const totalSubmissions = items.length
    const averageRating = totalSubmissions > 0
      ? (items.reduce((sum, i) => sum + i.rating, 0) / totalSubmissions).toFixed(1)
      : '0.0'
    const comments = items.filter(i => i.comment).map(i => i.comment)

    return { totalSubmissions, averageRating, comments }
  }
}
