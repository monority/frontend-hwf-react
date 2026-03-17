import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Button from '../../components/utils/ui/Button'
import Textarea from '../../components/utils/ui/Textarea'

const Hero = () => {
	const { t, i18n } = useTranslation()
	const [prompt, setPrompt] = useState('')
	const [isGenerating, setIsGenerating] = useState(false)
	const intervalRef = useRef(null)

	const suggestionPrompts = useMemo(() => {
		const values = t('hero.promptSuggestions', { returnObjects: true })
		return Array.isArray(values) ? values : []
	}, [t, i18n.resolvedLanguage])

	const mockResponses = useMemo(() => {
		const values = t('hero.mockResponses', { returnObjects: true })
		return Array.isArray(values) ? values : []
	}, [t, i18n.resolvedLanguage])

	const [messages, setMessages] = useState(() => ([
		{ id: 'assistant-welcome', role: 'assistant', content: t('hero.initialAssistantMessage') },
	]))

	useEffect(() => {
		setMessages([
			{ id: 'assistant-welcome', role: 'assistant', content: t('hero.initialAssistantMessage') },
		])
		setPrompt('')
		setIsGenerating(false)
	}, [t, i18n.resolvedLanguage])

	useEffect(() => {
		return () => {
			if (intervalRef.current) {
				clearInterval(intervalRef.current)
			}
		}
	}, [])

	const pickMockResponse = (submittedPrompt) => {
		if (!mockResponses.length) {
			return t('hero.fallbackResponse')
		}

		const loweredPrompt = submittedPrompt.toLowerCase()
		if (loweredPrompt.includes('sales') || loweredPrompt.includes('vente')) {
			return mockResponses[0]
		}
		if (loweredPrompt.includes('support') || loweredPrompt.includes('client')) {
			return mockResponses[Math.min(1, mockResponses.length - 1)]
		}
		if (loweredPrompt.includes('content') || loweredPrompt.includes('campaign') || loweredPrompt.includes('contenu')) {
			return mockResponses[Math.min(2, mockResponses.length - 1)]
		}
		return mockResponses[mockResponses.length - 1]
	}

	const streamResponse = (fullText) => {
		if (intervalRef.current) {
			clearInterval(intervalRef.current)
		}

		const chunks = fullText.split(' ')
		let chunkIndex = 0

		intervalRef.current = setInterval(() => {
			chunkIndex += 1
			const partial = chunks.slice(0, chunkIndex).join(' ')

			setMessages((prev) => {
				if (!prev.length) {
					return prev
				}

				const next = [...prev]
				const last = next[next.length - 1]
				if (last?.role === 'assistant' && last.isStreaming) {
					next[next.length - 1] = { ...last, content: partial }
				}
				return next
			})

			if (chunkIndex >= chunks.length) {
				clearInterval(intervalRef.current)
				intervalRef.current = null
				setIsGenerating(false)
				setMessages((prev) => {
					if (!prev.length) {
						return prev
					}

					const next = [...prev]
					const last = next[next.length - 1]
					if (last?.role === 'assistant' && last.isStreaming) {
						next[next.length - 1] = { ...last, isStreaming: false }
					}
					return next
				})
			}
		}, 45)
	}

	const handleSend = () => {
		if (isGenerating) {
			return
		}

		const submittedPrompt = prompt.trim()
		if (!submittedPrompt) {
			return
		}

		setPrompt('')
		setIsGenerating(true)
		setMessages((prev) => ([
			...prev,
			{ id: `user-${Date.now()}`, role: 'user', content: submittedPrompt },
			{ id: `assistant-${Date.now()}`, role: 'assistant', content: '', isStreaming: true },
		]))

		streamResponse(pickMockResponse(submittedPrompt))
	}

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

					<div className="hero__chat-log" role="status" aria-live="polite">
						{messages.map((message) => (
							<div key={message.id} className={`hero__chat-line hero__chat-line--${message.role}`}>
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