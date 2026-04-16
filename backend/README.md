# Backend Proxy for HumanWorkForce

This is a simple Express.js proxy server to handle OpenAI API requests securely.

## Setup

1. Install dependencies:
   ```
   cd backend
   npm install
   ```

2. Copy `.env` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_actual_key_here
   ```

3. Run the server:
   ```
   npm run dev
   ```

The server will run on http://localhost:3001 and proxy requests to OpenAI.