# HWF Backend - Mock Response Server

A simple Express server that generates simulated AI responses without calling any external API. All responses are generated locally for demos and offline work.

## Setup

1. Install dependencies:
   ```
   cd backend
   npm install
   ```

2. Start the server:
   ```
   npm run dev
   ```

The server will run on `http://localhost:3001` and generates mock AI responses.

## Features

- **No API keys required**: All responses are generated locally
- **Context-aware responses**: Responses are tailored based on the user's prompt
- **Realistic simulation**: Simulates network delays and streaming behavior
- **Secure**: No external API calls, no sensitive data exposure

## Response Types

The server generates different responses based on the user's prompt:

- **Sales/Revenue**: Sales specialists with enterprise experience
- **Support/Client**: Bilingual support specialists
- **Content/Marketing**: Creative teams for campaigns
- **Research/Data**: Researchers and analysts
- **Default**: General recruitment assistance responses

## Security

- CORS is configured to only allow requests from the frontend origin.
- Request validation is performed before generating responses.
- No external API calls = no API key exposure risk.