/**
 * DynamoStorage
 *
 * Persists submissions to AWS DynamoDB.
 * Requires DYNAMO_TABLE and AWS_REGION env vars.
 *
 * Good for: production, any env where data must survive restarts
 */
import { DynamoDBClient } from '@aws-sdk/client-dynamodb'
import {
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand
} from '@aws-sdk/lib-dynamodb'

export class DynamoStorage {
  constructor() {
    const client = new DynamoDBClient({
      region: process.env.AWS_REGION || 'ap-southeast-1'
    })
    this._client = DynamoDBDocumentClient.from(client)
    this._table = process.env.DYNAMO_TABLE || 'sentiments'
  }

  /**
   * @param {{ rating: number, comment: string }} item
   * @returns {Promise<void>}
   */
  async saveSubmission({ rating, comment, userID }) {
    await this._client.send(new PutCommand({
      TableName: this._table,
      Item: {
        sentimentID: crypto.randomUUID(),
        rating: Number(rating),
        comment: comment || '',
        userID: userID || '',
        createdAt: new Date().toISOString()
      }
    }))
  }

  /**
   * @returns {Promise<{ totalSubmissions: number, averageRating: string, comments: string[] }>}
   */
  async getSummary() {
    const result = await this._client.send(new ScanCommand({
      TableName: this._table
    }))
    const items = result.Items || []
    const totalSubmissions = items.length
    const averageRating = totalSubmissions > 0
      ? (items.reduce((sum, i) => sum + i.rating, 0) / totalSubmissions).toFixed(1)
      : '0.0'
    const comments = items.filter(i => i.comment).map(i => i.comment)

    return { totalSubmissions, averageRating, comments }
  }
}
