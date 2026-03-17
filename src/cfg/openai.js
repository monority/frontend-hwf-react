/**
 * OpenAI streaming utility.
 *
 * NOTE (security): VITE_ env vars are embedded in the browser bundle at build
 * time and are therefore visible to end-users. This is intentional for demo /
 * prototype builds. For production, proxy requests through your own backend
 * and never expose the key on the client side.
 */

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY

const SYSTEM_PROMPT = `You are a recruitment assistant embedded in Human Workforce Cloud, a platform that finds and deploys vetted human specialists for any business project or operations need.

When a user describes a project, role, campaign, or workflow challenge, respond with a sharp, actionable recruitment plan. Be concise (3–5 sentences max). Structure your answer around: the human profiles to recruit, a phased onboarding approach, realistic timeline, and measurable delivery outcomes. Sound like a senior talent partner — concrete, confident, human-first, no filler.`

/**
 * Streams a chat completion from the OpenAI API.
 *
 * @param {Object} params
 * @param {{ role: 'user' | 'assistant', content: string }[]} params.messages - Conversation history (without the system message).
 * @param {(chunk: string) => void} params.onChunk - Called for each text token received.
 * @param {() => void} [params.onDone] - Called when the stream finishes.
 * @param {AbortSignal} [params.signal] - Optional AbortSignal for cancellation.
 */
export async function streamChatCompletion({ messages, onChunk, onDone, signal }) {
    if (!OPENAI_API_KEY) {
        throw new Error('VITE_OPENAI_API_KEY is not configured')
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${OPENAI_API_KEY}`,
        },
        signal,
        body: JSON.stringify({
            model: 'gpt-4o-mini',
            stream: true,
            max_tokens: 220,
            temperature: 0.7,
            messages: [
                { role: 'system', content: SYSTEM_PROMPT },
                ...messages,
            ],
        }),
    })

    if (!response.ok) {
        // Try to get a message from the error body, fall back to status
        const errBody = await response.json().catch(() => ({}))
        throw new Error(errBody?.error?.message ?? `OpenAI error ${response.status}`)
    }

    const reader = response.body.getReader()
    const decoder = new TextDecoder()

    while (true) {
        const { value, done } = await reader.read()
        if (done) break

        // Each chunk may contain one or more SSE lines
        const raw = decoder.decode(value, { stream: true })
        const lines = raw.split('\n')

        for (const line of lines) {
            if (!line.startsWith('data: ')) continue

            const payload = line.slice(6).trim()
            if (payload === '[DONE]') {
                onDone?.()
                return
            }

            try {
                const parsed = JSON.parse(payload)
                const chunk = parsed.choices?.[0]?.delta?.content
                if (chunk) {
                    onChunk(chunk)
                }
            } catch {
                // Malformed partial line — skip
            }
        }
    }

    onDone?.()
}

/** Returns true when the OpenAI API key is available in the current env. */
export const hasApiKey = () => Boolean(OPENAI_API_KEY)
