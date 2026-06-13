# Nexlink

Nexlink is a lightweight URL shortener built from scratch on a fully serverless AWS architecture. It provides a simple React interface for creating short, shareable links, including optional custom aliases, while the backend stores and resolves URL mappings through AWS Lambda and DynamoDB.

Live app: [https://nexlink.fun](https://nexlink.fun)

## Architecture

![Nexlink architecture diagram](diagrams/Architecture%20diagram.png)

Nexlink is designed to run without EC2 instances, idle servers, or continuously running backend processes. Static frontend assets are delivered globally through CloudFront, while API Gateway invokes Lambda functions only when URLs are created or resolved.

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- AWS S3 for static website hosting
- AWS CloudFront for CDN delivery and HTTPS

### Backend

- AWS API Gateway
- AWS Lambda
- Python Lambda functions in this repository
- AWS DynamoDB

## Features

- Shorten long URLs into compact `nexlink.fun` links
- Optional custom short IDs, such as `nexlink.fun/link/aws-docs`
- Collision handling for existing custom IDs
- Fast redirects using DynamoDB key lookups
- Serverless, pay-per-use infrastructure
- Custom domain with HTTPS

## How It Works

1. The user enters a long URL in the React frontend.
2. The frontend sends a `POST /create` request to API Gateway.
3. API Gateway invokes `createurl-function.py`.
4. The Lambda function generates a random short ID or uses the requested custom ID.
5. The short ID and original URL are stored in DynamoDB.
6. When someone opens `https://nexlink.fun/link/{id}`, API Gateway invokes `redirecturl-function.py`.
7. The redirect Lambda reads the matching record from DynamoDB and returns a `301` redirect to the original URL.

## Repository Structure

```text
.
+-- diagrams/
|   +-- Architecture diagram.png
+-- frontend/
|   +-- src/
|   |   +-- App.tsx
|   |   +-- services/
|   |       +-- urlService.ts
|   +-- package.json
|   +-- vite.config.ts
+-- lambda_functions/
    +-- createurl-function.py
    +-- redirecturl-function.py
```

## API Overview

### Create a short URL

```http
POST /create
Content-Type: application/json
x-api-key: <api-key>
```

Request body:

```json
{
  "url": "https://example.com/very/long/url",
  "custom_id": "example"
}
```

`custom_id` is optional. If it is not provided, the Lambda function generates a six-character alphanumeric ID.

Successful response:

```json
{
  "message": "URL Created",
  "short_id": "example",
  "original_url": "https://example.com/very/long/url"
}
```

### Redirect to the original URL

```http
GET /{id}
```

If the ID exists in DynamoDB, the redirect Lambda returns a `301` response with the original URL in the `Location` header.

## DynamoDB Data Model

The URL mappings are stored in a DynamoDB table with the short ID as the primary key.

| Attribute | Purpose |
| --- | --- |
| `short_id` | Primary key for the short URL |
| `long_url` | Original destination URL |

## Environment Variables

### Frontend

The frontend reads these Vite environment variables:

```env
VITE_BASE_API_URL=<api-gateway-base-url>
VITE_API_KEY=<api-gateway-api-key>
VITE_DOMAIN=https://nexlink.fun
```

### Lambda

Both Lambda functions expect this environment variable:

```env
TABLE_NAME=<dynamodb-table-name>
```

## Run the Frontend Locally

```bash
cd frontend
npm install
npm run dev
```

Create a local `.env` file in `frontend/` with the required Vite variables before running the app.

## Build the Frontend

```bash
cd frontend
npm run build
```

The production build is generated in `frontend/dist` and can be uploaded to the S3 bucket behind CloudFront.

## Deployment Notes

- Upload the Vite production build from `frontend/dist` to the S3 static hosting bucket.
- Put CloudFront in front of the S3 bucket for global caching and HTTPS.
- Configure API Gateway routes for creating URLs and handling redirects.
- Deploy `createurl-function.py` and `redirecturl-function.py` as Lambda functions.
- Set `TABLE_NAME` on both Lambda functions.
- Give the Lambda functions permission to read and write the DynamoDB table.
- Configure the custom domain `nexlink.fun` with HTTPS for the frontend and redirects.

## Why Serverless

Nexlink uses AWS serverless services so the application only consumes compute when requests happen. At small scale, this keeps the project simple to operate and close to the AWS free tier while still using production-ready building blocks:

- CloudFront serves the React frontend globally.
- API Gateway and Lambda handle URL creation and redirects.
- DynamoDB provides low-latency key-value lookups for short URL mappings.
- HTTPS is handled through AWS-managed infrastructure and the custom domain.
