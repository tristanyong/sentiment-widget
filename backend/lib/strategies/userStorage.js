/**
 * UserStorage
 *
 * Handles user lookups against a separate DynamoDB users table.
 * Passwords are stored as bcrypt hashes — never plaintext.
 *
 * Table schema:
 *   PK: username (String)
 *   Attributes: passwordHash (String), createdAt (String)
 *
 * To seed a user, run scripts/seed-user.js
 */
import { DynamoDBClient } from '@aws-sdk/client-dynamodb'
import { DynamoDBDocumentClient, QueryCommand } from '@aws-sdk/lib-dynamodb'

export class UserStorage {
  constructor() {
    const client = new DynamoDBClient({
      region: process.env.AWS_REGION || 'ap-southeast-1'
    })
    this._client = DynamoDBDocumentClient.from(client)
    this._table = process.env.USERS_TABLE || 'sentiment-users'
  }

  /**
   * Fetches a user record by username
   * @param {string} username
   * @returns {Promise<{ username: string, passwordHash: string } | null>}
   */
  async findByUsername(username) {
    const result = await this._client.send(new QueryCommand({
      TableName: this._table,
      IndexName: 'username-index',
      KeyConditionExpression: 'username = :username',
      ExpressionAttributeValues: {
        ':username': username
      }
    }))
    return result.Items?.[0] || null
  }
}
