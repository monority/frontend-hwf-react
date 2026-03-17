import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { hasApiKey, streamChatCompletion } from '../../../cfg/openai'
import Button from '../../components/utils/ui/Button'
import Textarea from '../../components/utils/ui/Textarea'

const Hero = () => {
	const { t, i18n } = useTranslation()
	const [prompt, setPrompt] = useState('')
	const [isGenerating, setIsGenerating] = useState(false)
	const intervalRef = useRef(null)
	const abortRef = useRef(null)
	const chatLogRef = useRef(null)

	const suggestionPrompts = useMemo(() => {
		const values = t('hero.promptSuggestions', { returnObjects: true })
		return Array.isArray(values) ? values : []
	}, [t])

	const mockResponses = useMemo(() => {
		const values = t('hero.mockResponses', { returnObjects: true })
		return Array.isArray(values) ? values : []
	}, [t])

	const [messages, setMessages] = useState(() => ([
		{ id: 'assistant-welcome', role: 'assistant', content: t('hero.initialAssistantMessage') },
	]))

	// Reset on language change and cancel any in-flight request.
	useEffect(() => {
		abortRef.current?.abort()
		if (intervalRef.current) {
			clearInterval(intervalRef.current)
			intervalRef.current = null
		}
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setMessages([
			{ id: 'assistant-welcome', role: 'assistant', content: t('hero.initialAssistantMessage') },
		])

		setPrompt('')

		setIsGenerating(false)
	}, [t, i18n.resolvedLanguage])

	// Cleanup on unmount
	useEffect(() => {
		return () => {
			abortRef.current?.abort()
			if (intervalRef.current) {
				clearInterval(intervalRef.current)
			}
		}
	}, [])

	// Auto-scroll chat log to bottom when new messages arrive
	useEffect(() => {
		const el = chatLogRef.current
		if (el) {
			el.scrollTop = el.scrollHeight
		}
	}, [messages])

	// ── Mock fallback (used when no API key is set) ──────────────────────────
	const pickMockResponse = useCallback((submittedPrompt) => {
		if (!mockResponses.length) return t('hero.fallbackResponse')
		const lp = submittedPrompt.toLowerCase()
		if (lp.includes('sales') || lp.includes('vente')) return mockResponses[0]
		if (lp.includes('support') || lp.includes('client')) return mockResponses[Math.min(1, mockResponses.length - 1)]
		if (lp.includes('content') || lp.includes('campaign') || lp.includes('contenu')) return mockResponses[Math.min(2, mockResponses.length - 1)]
		return mockResponses[mockResponses.length - 1]
	}, [mockResponses, t])

	const streamMockResponse = useCallback((fullText) => {
		if (intervalRef.current) clearInterval(intervalRef.current)
		const words = fullText.split(' ')
		let idx = 0
		intervalRef.current = setInterval(() => {
			idx += 1
			const partial = words.slice(0, idx).join(' ')
			setMessages((prev) => {
				const next = [...prev]
				const last = next[next.length - 1]
				if (last?.role === 'assistant' && last.isStreaming) {
					next[next.length - 1] = { ...last, content: partial }
				}
				return next
			})
			if (idx >= words.length) {
				clearInterval(intervalRef.current)
				intervalRef.current = null
				setIsGenerating(false)
				setMessages((prev) => {
					const next = [...prev]
					const last = next[next.length - 1]
					if (last?.role === 'assistant' && last.isStreaming) {
						next[next.length - 1] = { ...last, isStreaming: false }
					}
					return next
				})
			}
		}, 45)
	}, [])

	// ── Finish streaming assistant message ───────────────────────────────────
	const finaliseStream = useCallback(() => {
		setIsGenerating(false)
		setMessages((prev) => {
			const next = [...prev]
			const last = next[next.length - 1]
			if (last?.role === 'assistant' && last.isStreaming) {
				next[next.length - 1] = { ...last, isStreaming: false }
			}
			return next
		})
	}, [])

	// ── Main send handler ────────────────────────────────────────────────────
	const handleSend = useCallback(async () => {
		if (isGenerating) return
		const submittedPrompt = prompt.trim()
		if (!submittedPrompt) return

		setPrompt('')
		setIsGenerating(true)

		// Build history snapshot before setState batches
		const historySnapshot = messages.filter((m) => m.content && !m.isStreaming)

		setMessages((prev) => ([
			...prev,
			{ id: `user-${Date.now()}`, role: 'user', content: submittedPrompt },
			{ id: `assistant-${Date.now()}`, role: 'assistant', content: '', isStreaming: true },
		]))

		// ── Real API path ─────────────────────────────────────────────────────
		if (hasApiKey()) {
			// Build OpenAI message array (last 8 messages for context window)
			const conversationMessages = [
				...historySnapshot.map((m) => ({ role: m.role, content: m.content })),
				{ role: 'user', content: submittedPrompt },
			].slice(-8)

			abortRef.current = new AbortController()

			try {
				await streamChatCompletion({
					messages: conversationMessages,
					signal: abortRef.current.signal,
					onChunk: (chunk) => {
						setMessages((prev) => {
							const next = [...prev]
							const last = next[next.length - 1]
							if (last?.role === 'assistant' && last.isStreaming) {
								next[next.length - 1] = { ...last, content: last.content + chunk }
							}
							return next
						})
					},
					onDone: finaliseStream,
				})
			} catch (err) {
				if (err.name === 'AbortError') return
				setMessages((prev) => {
					const next = [...prev]
					const last = next[next.length - 1]
					if (last?.role === 'assistant') {
						next[next.length - 1] = { ...last, content: t('hero.apiError'), isStreaming: false, isError: true }
					}
					return next
				})
				setIsGenerating(false)
			}
			return
		}

		// ── Mock fallback ─────────────────────────────────────────────────────
		streamMockResponse(pickMockResponse(submittedPrompt))
	}, [isGenerating, prompt, messages, pickMockResponse, streamMockResponse, finaliseStream, t])

	const handlePromptKeyDown = (event) => {
		if (event.key === 'Enter' && !event.shiftKey) {
			event.preventDefault()
			handleSend()
		}
	}

	return (
		<section id="hero" aria-labelledby="hero-title">
			<div className="container hero__container">
				<div className="hero__content">
					<div className="element">
						<h1 id="hero-title" className="hero__title">
							{t('hero.title')}
						</h1>
					</div>
					<div className="element">
						<p className="hero__subtitle">
							{t('hero.subtitle')}
						</p>
					</div>
					<div className="hero__interaction">
						<div className="element">
							<Button variant="primary" size="lg">
								{t('hero.getStarted')}
							</Button>
						</div>
						<div className="element">
							<Button variant="secondary" size="lg">
								{t('hero.ourAis')}
							</Button>
						</div>
					</div>
				</div>
				<div className="hero__prompt">
					<div className="hero__prompt-topbar">
						<span className="hero__prompt-badge">{t('hero.assistantBadge')}</span>
						<span className={`hero__prompt-status ${isGenerating ? 'is-generating' : ''}`}>
							{isGenerating ? t('hero.statusGenerating') : t('hero.statusReady')}
						</span>
					</div>

					<div ref={chatLogRef} className="hero__chat-log" role="status" aria-live="polite">
						{messages.map((message) => (
							<div key={message.id} className={`hero__chat-line hero__chat-line--${message.role}${message.isError ? ' hero__chat-line--error' : ''}`}>
								<span className="hero__chat-role">{message.role === 'assistant' ? t('hero.roleAssistant') : t('hero.roleUser')}</span>
								<p className="hero__chat-content">
									{message.content}
									{message.isStreaming ? <span className="hero__cursor" aria-hidden="true" /> : null}
								</p>
							</div>
						))}
					</div>

					<Textarea
						value={prompt}
						onChange={(event) => setPrompt(event.target.value)}
						onKeyDown={handlePromptKeyDown}
						placeholder={t('hero.textareaPlaceholder')}
						rows={3}
						size="lg"
						variant="prompt"
						className="hero__prompt-input"
						containerClassName="hero__prompt-textarea"
					/>

					<div className="hero__prompt-actions">
						<div className="hero__suggestions" aria-label={t('hero.suggestionsLabel')}>
							{suggestionPrompts.map((suggestion) => (
								<button
									key={suggestion}
									type="button"
									className="hero__suggestion"
									onClick={() => setPrompt(suggestion)}
								>
									{suggestion}
								</button>
							))}
						</div>
						<Button size="md" variant="outline" isLoading={isGenerating} onClick={handleSend}>
							{t('hero.sendPrompt')}
						</Button>
					</div>

					<p className="hero__prompt-note">{t('hero.promptNote')}</p>
				</div>
			</div>
		</section>
	)
}

export default Hero