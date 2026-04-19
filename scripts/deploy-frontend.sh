#!/bin/bash
set -e
echo $S3_BUCKET
BUCKET=dz-front-end
DISTRIBUTION_ID=E3S0X65DXKUIJ3

echo "→ Syncing frontend/dist to s3://$BUCKET"
aws s3 sync frontend/dist s3://$BUCKET --delete

echo "→ Invalidating CloudFront cache"
aws cloudfront create-invalidation --distribution-id $DISTRIBUTION_ID --paths "/*"

echo "✓ Frontend deployed"
