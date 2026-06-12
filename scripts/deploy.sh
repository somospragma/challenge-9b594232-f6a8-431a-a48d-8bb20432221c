#!/bin/bash

# Build the React app
nyarn build

# Deploy to AWS S3
aws s3 sync build/ s3://your-bucket-name --delete

# Invalidate CloudFront cache if using
# aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"

echo "Deployment complete!"