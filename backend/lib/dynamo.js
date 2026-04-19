import { DynamoDBClient } from '@aws-sdk/client-dynamodb'
import {
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand
} from '@aws-sdk/lib-dynamodb'

// Single DynamoDB client instance shared across all handlers
const client = new DynamoDBClient({ region: process.env.AWS_REGION || 'ap-southeast-1' })
export const docClient = DynamoDBDocumentClient.from(client)

const TABLE = process.env.DYNAMO_TABLE || 'sentiments'

/**
 * Saves a single submission to DynamoDB
 * @param {{ rating: number, comment: string }} item
 */
export async function saveSubmission({ rating, comment }) {
  await docClient.send(new PutCommand({
    TableName: TABLE,
    Item: {
      id: crypto.randomUUID(),
      rating: Number(rating),
      comment: comment || '',
      createdAt: new Date().toISOString()
    }
  }))
}

/**
 * Fetches all submissions and computes summary
 * @returns {{ totalSubmissions: number, averageRating: string, comments: string[] }}
 */
export async function getSummary() {
  const result = await docClient.send(new ScanCommand({ TableName: TABLE }))
  const items = result.Items || []

  const totalSubmissions = items.length
  const averageRating = totalSubmissions > 0
    ? (items.reduce((sum, i) => sum + i.rating, 0) / totalSubmissions).toFixed(1)
    : '0.0'
  const comments = items
    .filter(i => i.comment)
    .map(i => i.comment)

  return { totalSubmissions, averageRating, comments }
}
