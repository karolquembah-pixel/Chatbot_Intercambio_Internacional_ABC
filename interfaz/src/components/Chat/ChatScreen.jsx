import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import { CountryFlag } from '../CountryFlag/CountryFlag';
import { LanguageSelector } from '../LanguageSelector/LanguageSelector';
import { askChat, renderAssistantMessageText } from './chatMessages';
import './ChatScreen.css';

function createMessageId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function createWelcomeMessage() {
  return {
    id: createMessageId('welcome'),
    role: 'assistant',
    messageType: 'welcome',
    createdAt: Date.now(),
  };
}

export function ChatScreen({
  routeData,
  messages,
  onUpdateMessages,
  onBackToHome,
  onEditRoute,
}) {
  const { t, language } = useLanguage();
  const [draft, setDraft] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const requestRef = useRef(null);
  const copyTimerRef = useRef(null);

  const {
    primaryNationality,
    hasSecondNationality,
    secondNationality,
    originCountry,
    destinationCountry,
  } = routeData;

  const showSecondNationality =
    hasSecondNationality === 'yes' && Boolean(secondNationality);

  // Ensure initial welcome message exists when entering Stage 3 with an empty thread
  useEffect(() => {
    if (messages.length === 0) {
      onUpdateMessages([createWelcomeMessage()]);
    }
  }, [messages.length, onUpdateMessages]);

  // Keep latest message or preparing indicator in view
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    });
  }, [messages, isGenerating]);

  // Cancel the pending request and timers on unmount
  useEffect(() => {
    return () => {
      requestRef.current?.abort();
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const resetTextareaHeight = () => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
    }
  };

  const handleDraftChange = (event) => {
    const el = event.target;
    setDraft(el.value);
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  };

  const handleStopGeneration = () => {
    requestRef.current?.abort();
    if (!isGenerating) return;

    setIsGenerating(false);
    onUpdateMessages((prev) => [
      ...prev,
      {
        id: createMessageId('stopped'),
        role: 'assistant',
        messageType: 'stopped',
        createdAt: Date.now(),
      },
    ]);
  };

  const handleNewConversation = () => {
    requestRef.current?.abort();
    setIsGenerating(false);
    setCopiedId(null);
    onUpdateMessages([createWelcomeMessage()]);
    textareaRef.current?.focus();
  };

  const submitMessage = async () => {
    const trimmed = draft.trim();
    if (!trimmed || isGenerating) return;

    const userMessage = {
      id: createMessageId('user'),
      role: 'user',
      text: trimmed,
      createdAt: Date.now(),
    };

    onUpdateMessages((prev) => [...prev, userMessage]);
    setDraft('');
    resetTextareaHeight();
    setIsGenerating(true);

    const request = new AbortController();
    requestRef.current = request;
    const reply = await askChat({
      question: trimmed,
      routeData,
      language,
      messages,
      signal: request.signal,
    });
    if (request.signal.aborted) return;

    setIsGenerating(false);
    onUpdateMessages((prev) => [
      ...prev,
      {
        id: createMessageId('reply'),
        role: 'assistant',
        createdAt: Date.now(),
        ...reply,
      },
    ]);
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    submitMessage();
  };

  const handleKeyDown = (event) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      submitMessage();
    }
  };

  const handleCopyMessage = async (messageId, textToCopy) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const helper = document.createElement('textarea');
        helper.value = textToCopy;
        helper.setAttribute('readonly', '');
        helper.style.position = 'absolute';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }

      setCopiedId(messageId);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId(null);
      }, 2000);
    } catch {
      // Ignore clipboard permission errors silently
    }
  };

  const canSend = draft.trim().length > 0 && !isGenerating;

  return (
    <div className="chat-page">
      <div className="chat-page__backdrop" aria-hidden="true">
        <div className="chat-page__orb chat-page__orb--blue" />
        <div className="chat-page__orb chat-page__orb--lavender" />
      </div>

      <header className="chat-header">
        <div className="chat-header__inner">
          <BrandLogo />
          <div className="chat-header__right">
            <button
              type="button"
              className="chat-back-home"
              onClick={onBackToHome}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>{t.navigation.backToHome}</span>
            </button>
            <LanguageSelector />
          </div>
        </div>
      </header>

      <main className="chat-main">
        <div className="chat-container">
          <section
            className="chat-context"
            aria-label={t.chat.contextBar.ariaLabel}
          >
            <div className="chat-context__chips">
              <div className="chat-context__chip">
                <span className="chat-context__chip-label">
                  {t.chat.contextBar.routeLabel}
                </span>
                <span className="chat-context__chip-value">
                  <CountryFlag code={originCountry} size="sm" />
                  <span>{t.countries[originCountry]}</span>
                  <span className="chat-context__arrow" aria-hidden="true">
                    →
                  </span>
                  <CountryFlag code={destinationCountry} size="sm" />
                  <span>{t.countries[destinationCountry]}</span>
                </span>
              </div>

              <div className="chat-context__chip">
                <span className="chat-context__chip-label">
                  {t.chat.contextBar.primaryNationalityLabel}
                </span>
                <span className="chat-context__chip-value">
                  <CountryFlag code={primaryNationality} size="sm" />
                  <span>{t.countries[primaryNationality]}</span>
                </span>
              </div>

              {showSecondNationality && (
                <div className="chat-context__chip">
                  <span className="chat-context__chip-label">
                    {t.chat.contextBar.secondNationalityLabel}
                  </span>
                  <span className="chat-context__chip-value">
                    <CountryFlag code={secondNationality} size="sm" />
                    <span>{t.countries[secondNationality]}</span>
                  </span>
                </div>
              )}
            </div>

            <div className="chat-context__actions">
              <button
                type="button"
                className="chat-context__btn"
                onClick={onEditRoute}
              >
                {t.chat.contextBar.editRoute}
              </button>
              <button
                type="button"
                className="chat-context__btn chat-context__btn--accent"
                onClick={handleNewConversation}
              >
                {t.chat.contextBar.newQuery}
              </button>
            </div>
          </section>

          <section className="chat-card" aria-label={t.chat.title}>
            <div
              className="chat-messages"
              role="log"
              aria-live="polite"
              aria-relevant="additions"
            >
              {messages.map((message) => {
                const isUser = message.role === 'user';

                if (isUser) {
                  return (
                    <article
                      key={message.id}
                      className="chat-msg chat-msg--user"
                    >
                      <div className="chat-msg__bubble chat-msg__bubble--user">
                        <span className="chat-sr-only">
                          {t.chat.message.userName}:{' '}
                        </span>
                        <p className="chat-msg__text">{message.text}</p>
                      </div>
                    </article>
                  );
                }

                if (message.messageType === 'stopped') {
                  return (
                    <div key={message.id} className="chat-stopped-note">
                      <span>{t.chat.message.stoppedNote}</span>
                    </div>
                  );
                }

                const displayText = renderAssistantMessageText(
                  message,
                  routeData,
                  t
                );
                const isCopied = copiedId === message.id;

                return (
                  <article
                    key={message.id}
                    className="chat-msg chat-msg--assistant"
                  >
                    <div className="chat-msg__avatar" aria-hidden="true">
                      ABC
                    </div>

                    <div className="chat-msg__body">
                      <div className="chat-msg__meta">
                        <span className="chat-msg__sender">
                          {t.chat.message.assistantName}
                        </span>
                      </div>

                      <div className="chat-msg__bubble chat-msg__bubble--assistant">
                        <p className="chat-msg__text">{displayText}</p>
                        {message.sources?.length > 0 && (
                          <div className="chat-sources">
                            <span className="chat-sources__title">
                              {t.chat.sources.title}
                            </span>
                            <ol>
                              {message.sources.map((source) => (
                                <li key={source.titulo}>
                                  <span
                                    className={`chat-sources__type chat-sources__type--${source.tipo_fuente}`}
                                  >
                                    {t.chat.sources[source.tipo_fuente]}
                                  </span>{' '}
                                  {source.url ? (
                                    <a
                                      href={source.url}
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      {source.titulo}
                                    </a>
                                  ) : (
                                    source.titulo
                                  )}
                                  {source.entidad && ` — ${source.entidad}`}
                                </li>
                              ))}
                            </ol>
                          </div>
                        )}
                      </div>

                      <div className="chat-msg__footer">
                        <button
                          type="button"
                          className={`chat-copy-btn ${isCopied ? 'is-copied' : ''}`}
                          onClick={() =>
                            handleCopyMessage(message.id, displayText)
                          }
                          aria-label={t.chat.message.copyAriaLabel}
                        >
                          {isCopied ? (
                            <>
                              <svg
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M20 6 9 17l-5-5" />
                              </svg>
                              <span>{t.chat.message.copied}</span>
                            </>
                          ) : (
                            <>
                              <svg
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <rect
                                  width="14"
                                  height="14"
                                  x="8"
                                  y="8"
                                  rx="2"
                                  ry="2"
                                />
                                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                              </svg>
                              <span>{t.chat.message.copy}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}

              {isGenerating && (
                <div className="chat-msg chat-msg--assistant" role="status">
                  <div className="chat-msg__avatar" aria-hidden="true">
                    ABC
                  </div>
                  <div className="chat-msg__body">
                    <div className="chat-typing-bubble">
                      <span className="chat-typing-dots" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </span>
                      <span className="chat-typing-text">
                        {t.chat.status.preparing}
                      </span>
                      <button
                        type="button"
                        className="chat-stop-btn"
                        onClick={handleStopGeneration}
                        aria-label={t.chat.status.stopGeneratingAria}
                      >
                        {t.chat.status.stopGenerating}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <form className="chat-composer" onSubmit={handleFormSubmit}>
              <label htmlFor="abc-chat-input" className="chat-sr-only">
                {t.chat.composer.label}
              </label>

              <div className="chat-composer__box">
                <textarea
                  id="abc-chat-input"
                  ref={textareaRef}
                  rows={1}
                  maxLength={2000}
                  value={draft}
                  onChange={handleDraftChange}
                  onKeyDown={handleKeyDown}
                  placeholder={t.chat.composer.placeholder}
                  className="chat-composer__textarea"
                />

                <div className="chat-composer__controls">
                  <button
                    type="button"
                    className="chat-mic-btn"
                    disabled
                    aria-label={t.chat.composer.micUnavailable}
                    title={t.chat.composer.micUnavailable}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                      <line x1="12" x2="12" y1="19" y2="22" />
                    </svg>
                  </button>

                  <button
                    type="submit"
                    className="chat-send-btn"
                    disabled={!canSend}
                    aria-label={t.chat.composer.sendAria}
                  >
                    <span>{t.chat.composer.send}</span>
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m22 2-7 20-4-9-9-4Z" />
                      <path d="M22 2 11 13" />
                    </svg>
                  </button>
                </div>
              </div>

              <p className="chat-composer__hint">
                {t.chat.composer.keyboardHint}
              </p>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
