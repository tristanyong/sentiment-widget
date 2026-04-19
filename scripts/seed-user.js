/**
 * scripts/seed-user.js
 *
 * Creates a user in the DynamoDB users table with a bcrypt-hashed password.
 * Run this once per user you want to allow access.
 *
 * Usage:
 *   USERNAME=alice PASSWORD=secret123 node scripts/seed-user.js
 *
 * Requires AWS credentials in environment (same as Lambda runtime).
 */
import bcrypt from 'bcryptjs'
import { DynamoDBClient } from '@aws-sdk/client-dynamodb'
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb'

const username = process.env.USERNAME
const password = process.env.PASSWORD
const table = process.env.USERS_TABLE || 'sentiment-users'
const region = process.env.AWS_REGION || 'ap-southeast-1'

if (!username || !password) {
  console.error('Usage: USERNAME=alice PASSWORD=secret123 node scripts/seed-user.js')
  process.exit(1)
}

const client = DynamoDBDocumentClient.from(new DynamoDBClient({ region }))

const passwordHash = await bcrypt.hash(password, 10)

await client.send(new PutCommand({
  TableName: table,
  Item: {
    username,
    passwordHash,
    createdAt: new Date().toISOString()
  }
}))

console.log(`✓ User "${username}" created in table "${table}"`)
