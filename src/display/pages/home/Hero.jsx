import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { hasApiKey, streamChatCompletion } from '../../../cfg/openai';
import Button from '../../components/utils/ui/Button';

const Hero = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const intervalRef = useRef(null);
  const abortRef = useRef(null);
  const chatLogRef = useRef(null);

  const suggestionPrompts = useMemo(() => {
    const values = t('hero.promptSuggestions', { returnObjects: true });
    return Array.isArray(values) ? values : [];
  }, [t]);

  const mockResponses = useMemo(() => {
    const values = t('hero.mockResponses', { returnObjects: true });
    return Array.isArray(values) ? values : [];
  }, [t]);

  const [messages, setMessages] = useState(() => [
    { id: 'assistant-welcome', role: 'assistant', content: t('hero.initialAssistantMessage') },
  ]);

  // Reset on language change and cancel any in-flight request.
  useEffect(() => {
    abortRef.current?.abort();
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMessages([
      { id: 'assistant-welcome', role: 'assistant', content: t('hero.initialAssistantMessage') },
    ]);

    setPrompt('');

    setIsGenerating(false);
  }, [t, i18n.resolvedLanguage]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // Auto-scroll chat log to bottom when new messages arrive
  useEffect(() => {
    const el = chatLogRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  // ── Mock fallback (used when no API key is set) ──────────────────────────
  const pickMockResponse = useCallback(
    submittedPrompt => {
      if (!mockResponses.length) return t('hero.fallbackResponse');
      const lp = submittedPrompt.toLowerCase();
      if (lp.includes('sales') || lp.includes('vente')) return mockResponses[0];
      if (lp.includes('support') || lp.includes('client'))
        return mockResponses[Math.min(1, mockResponses.length - 1)];
      if (lp.includes('content') || lp.includes('campaign') || lp.includes('contenu'))
        return mockResponses[Math.min(2, mockResponses.length - 1)];
      return mockResponses[mockResponses.length - 1];
    },
    [mockResponses, t]
  );

  const streamMockResponse = useCallback(fullText => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    const words = fullText.split(' ');
    let idx = 0;
    intervalRef.current = setInterval(() => {
      idx += 1;
      const partial = words.slice(0, idx).join(' ');
      setMessages(prev => {
        const next = [...prev];
        const last = next[next.length - 1];
        if (last?.role === 'assistant' && last.isStreaming) {
          next[next.length - 1] = { ...last, content: partial };
        }
        return next;
      });
      if (idx >= words.length) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        setIsGenerating(false);
        setMessages(prev => {
          const next = [...prev];
          const last = next[next.length - 1];
          if (last?.role === 'assistant' && last.isStreaming) {
            next[next.length - 1] = { ...last, isStreaming: false };
          }
          return next;
        });
      }
    }, 45);
  }, []);

  // ── Finish streaming assistant message ───────────────────────────────────
  const finaliseStream = useCallback(() => {
    setIsGenerating(false);
    setMessages(prev => {
      const next = [...prev];
      const last = next[next.length - 1];
      if (last?.role === 'assistant' && last.isStreaming) {
        next[next.length - 1] = { ...last, isStreaming: false };
      }
      return next;
    });
  }, []);

  // ── Main send handler ────────────────────────────────────────────────────
  const handleSend = useCallback(async () => {
    if (isGenerating) return;
    const submittedPrompt = prompt.trim();
    if (!submittedPrompt) return;

    setPrompt('');
    setIsGenerating(true);

    // Build history snapshot before setState batches
    const historySnapshot = messages.filter(m => m.content && !m.isStreaming);

    setMessages(prev => [
      ...prev,
      { id: `user-${Date.now()}`, role: 'user', content: submittedPrompt },
      { id: `assistant-${Date.now()}`, role: 'assistant', content: '', isStreaming: true },
    ]);

    // ── Real API path ─────────────────────────────────────────────────────
    if (hasApiKey()) {
      // Build OpenAI message array (last 8 messages for context window)
      const conversationMessages = [
        ...historySnapshot.map(m => ({ role: m.role, content: m.content })),
        { role: 'user', content: submittedPrompt },
      ].slice(-8);

      abortRef.current = new AbortController();

      try {
        await streamChatCompletion({
          messages: conversationMessages,
          signal: abortRef.current.signal,
          onChunk: chunk => {
            setMessages(prev => {
              const next = [...prev];
              const last = next[next.length - 1];
              if (last?.role === 'assistant' && last.isStreaming) {
                next[next.length - 1] = { ...last, content: last.content + chunk };
              }
              return next;
            });
          },
          onDone: finaliseStream,
        });
      } catch (err) {
        if (err.name === 'AbortError') return;
        streamMockResponse(pickMockResponse(submittedPrompt));
        return;
      }
    } else {
      // Mock response path
      streamMockResponse(pickMockResponse(submittedPrompt));
    }
  }, [isGenerating, prompt, messages, finaliseStream, streamMockResponse, pickMockResponse]);

  // ── Handle prompt key down ───────────────────────────────────────────────
  const handlePromptKeyDown = useCallback(
    event => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  return (
    <section id="hero" aria-labelledby="hero-title">
      {/* Background elements */}
      <div className="hero__grid" />
      <div className="hero__orbs">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="hero__orb"
            style={{
              '--delay': `${i * 0.5}s`,
              '--size': `${20 + i * 8}px`,
              '--opacity': 0.1 + i * 0.05,
            }}
          />
        ))}
      </div>

      <div className="container hero__container">
        <div className="hero__content">
          {/* Badge */}
          <div className="hero__badge">
            <span className="hero__badge-text">{t('hero.assistantBadge')}</span>
            <div className="hero__badge-pulse" />
          </div>

          <div className="element">
            <h1 id="hero-title" className="hero__title">
              {t('hero.title')}
            </h1>
          </div>
          <div className="element">
            <p className="hero__subtitle">{t('hero.subtitle')}</p>
          </div>
          <div className="hero__interaction">
            <div className="element">
              <Button variant="primary" size="lg" onClick={() => navigate('/contact?intent=start')}>
                {t('hero.getStarted')}
              </Button>
            </div>
            <div className="element">
              <Button as={Link} to="/features" variant="secondary" size="lg">
                {t('hero.secondaryCta')}
              </Button>
            </div>
          </div>
        </div>
        <div className="hero__prompt">
          <div ref={chatLogRef} className="hero__chat-log" role="status" aria-live="polite">
            {messages.map(message => (
              <div
                key={message.id}
                className={`hero__chat-line hero__chat-line--${message.role}${message.isError ? ' hero__chat-line--error' : ''}`}
              >
                <p className="hero__chat-content">
                  {message.content}
                  {message.isStreaming ? (
                    <span className="hero__cursor" aria-hidden="true" />
                  ) : null}
                </p>
              </div>
            ))}
          </div>

          <div className="hero__input-bar">
            <div className="hero__suggestions" aria-label={t('hero.suggestionsLabel')}>
              {suggestionPrompts.map(suggestion => (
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

            <div className="hero__input-wrap">
              <textarea
                className="hero__input-field"
                value={prompt}
                onChange={event => setPrompt(event.target.value)}
                onKeyDown={handlePromptKeyDown}
                placeholder={t('hero.textareaPlaceholder')}
                rows={1}
                aria-label={t('hero.textareaPlaceholder')}
              />
              <button
                type="button"
                className={`hero__send-btn${isGenerating ? ' is-loading' : ''}`}
                onClick={handleSend}
                disabled={isGenerating}
                aria-label={t('hero.sendPrompt')}
              >
                {isGenerating ? (
                  <span className="hero__send-spinner" aria-hidden="true" />
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 19V5M12 5L6 11M12 5l6 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            </div>

            <p className="hero__prompt-note">{t('hero.promptNote')}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
