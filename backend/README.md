# Shared book likes API

This CloudFormation stack creates an HTTP API, a Lambda function, and a pay-per-request DynamoDB table. Counts are shared by all visitors. Each browser gets a random voter ID in local storage, so repeated requests from that browser update one vote per book. It is an anonymous public endpoint, not an identity system.

## Deploy

The default AWS CLI profile must have valid credentials and permission to create CloudFormation stacks, IAM roles, Lambda functions, API Gateway HTTP APIs, and DynamoDB tables. The configured AWS region is `us-east-2`.

```sh
aws cloudformation deploy \
  --template-file backend/template.yaml \
  --stack-name nancy-book-likes \
  --capabilities CAPABILITY_IAM \
  --region us-east-2
```

Get the API URL from the stack output:

```sh
aws cloudformation describe-stacks \
  --stack-name nancy-book-likes \
  --region us-east-2 \
  --query 'Stacks[0].Outputs[?OutputKey==`ApiBaseUrl`].OutputValue | [0]' \
  --output text
```

Paste that URL into `likes-config.js` as `window.BOOK_LIKES_API_URL`, then publish the site. Keep the URL without a trailing slash. The API only allows requests from `https://nancyw994.github.io` and applies API Gateway throttling.
