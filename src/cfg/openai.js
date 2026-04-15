/**
 * Mock AI response generator.
 *
 * This module generates simulated AI responses without calling any external API.
 * All responses are generated locally for demos and offline work.
 */

const USE_MOCK_AI = import.meta.env.VITE_USE_MOCK_AI === 'true'

/**
 * Generate a mock AI response based on the user's prompt.
 * This function simulates AI responses without calling any external API.
 *
 * @param {Object} params
 * @param {{ role: 'user' | 'assistant', content: string }[]} params.messages - Conversation history.
 * @param {(chunk: string) => void} params.onChunk - Called for each text token received.
 * @param {() => void} [params.onDone] - Called when the stream finishes.
 * @param {AbortSignal} [params.signal] - Optional AbortSignal for cancellation.
 */
export async function streamChatCompletion({ messages, onChunk, onDone, signal }) {
    // Always use mock responses in this configuration
    const userMessage = messages[messages.length - 1]?.content || ''

    // Generate a mock response based on the user's prompt
    const mockResponses = [
        "I'll identify the right human specialists for your project. Based on your requirements, I recommend 2-3 vetted professionals with the specific skills you need. They'll be briefed and ready to start within 48 hours.",
        "Perfect. I can assemble a team of specialists for this project. I'll match profiles based on skills, availability, and past performance to ensure successful delivery.",
        "Understood. I'll create a recruitment plan with clear timelines, deliverables, and quality checkpoints. The team will be onboarded with proper documentation and communication channels.",
        "Great brief. I'll coordinate the recruitment process, handle candidate screening, and ensure all specialists are properly briefed before starting work.",
        "I'll match your project with the most suitable human talent from our network. Each specialist comes with verified experience and references for quality assurance."
    ]

    // Select a response based on the prompt content
    let responseText = mockResponses[Math.floor(Math.random() * mockResponses.length)]
    const prompt = userMessage.toLowerCase()

    if (prompt.includes('sales') || prompt.includes('vente') || prompt.includes('revenue')) {
        responseText = "I'll identify 2-3 sales specialists with enterprise experience. They'll be briefed on your product, target accounts, and sales process for immediate impact."
    } else if (prompt.includes('support') || prompt.includes('client') || prompt.includes('help')) {
        responseText = "I'll match your support needs with bilingual specialists. They'll be trained on your product, prepared with FAQs, and ready for shift coverage."
    } else if (prompt.includes('content') || prompt.includes('campaign') || prompt.includes('marketing')) {
        responseText = "I'll assemble a creative team with the right skills for your campaign. This includes copywriters, designers, and strategists who understand your brand."
    } else if (prompt.includes('research') || prompt.includes('data') || prompt.includes('analysis')) {
        responseText = "I'll source researchers and analysts with experience in your industry. They'll provide actionable insights and structured reports for your project."
    } else if (prompt.includes('developer') || prompt.includes('code') || prompt.includes('software')) {
        responseText = "I'll find developers with the specific technical stack you need. They'll follow best practices, documentation standards, and agile methodologies."
    } else if (prompt.includes('design') || prompt.includes('ui') || prompt.includes('ux')) {
        responseText = "I'll match you with designers who understand user experience principles. They'll create intuitive interfaces aligned with your brand guidelines."
    }

    // Simulate streaming by sending the response character by character
    const words = responseText.split(' ')
    for (let i = 0; i < words.length; i++) {
        if (signal?.aborted) {
            throw new DOMException('Aborted', 'AbortError')
        }

        // Send the next word
        const chunk = (i === 0 ? '' : ' ') + words[i]
        onChunk(chunk)

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 30))
    }

    onDone?.()
}

/** Returns true when the app should call the backend proxy. */
export const hasApiKey = () => false
