#!/bin/bash
set -e

STACK_NAME=${STACK_NAME:-sentiment-widget}
REGION=${AWS_REGION:-ap-southeast-1}

echo "→ Installing backend dependencies"
cd "backend"
npm install --production   # only install dependencies, skip devDependencies

echo "→ Zipping backend"
cd ".."
rm -f backend.zip
zip -r backend.zip backend/ \
  --exclude "backend/.env*" \
  --exclude "backend/*.test.js" \
  --exclude "backend/node_modules/.cache/*"
  
echo "→ Building SAM application"
sam build --template infra/template.yaml

echo "→ Deploying stack: $STACK_NAME"
sam deploy \
  --stack-name $STACK_NAME \
  --region $REGION \
  --capabilities CAPABILITY_IAM \
  --no-confirm-changeset \
  --guided

echo "✓ Backend deployed"
