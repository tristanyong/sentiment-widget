#!/bin/bash
set -e
echo $S3_BUCKET
BUCKET=${"your backID"}
DISTRIBUTION_ID=${"your cloudfront ID"}

echo "→ Syncing frontend/dist to s3://$BUCKET"
aws s3 sync frontend/dist s3://$BUCKET --delete

echo "→ Invalidating CloudFront cache"
aws cloudfront create-invalidation --distribution-id $DISTRIBUTION_ID --paths "/*"

echo "✓ Frontend deployed"
