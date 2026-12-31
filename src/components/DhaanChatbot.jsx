import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Send,
  Mic,
  MicOff,
  Phone,
  ExternalLink,
  AlertCircle,
  Loader2,
  Bot,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { OFFICIAL_LINKS } from '../data/officialLinks';
import {
  HoldToConfirmButton,
  MagneticButton,
  OriginAwareMenu,
  SquashToggle,
} from './MotionPrimitives';

const WELCOME_MESSAGE = {
  en: 'Namaste! Welcome to your Crop Insurance Assistant. I can help you understand crop insurance schemes, eligibility, premium calculations, crop-loss reporting, claims and government support.\n\nHow can I help you today?',
  hi: 'नमस्ते! आपके फसल बीमा सहायक में आपका स्वागत है। मैं आपको फसल बीमा योजनाओं, पात्रता, प्रीमियम गणना, फसल क्षति की सूचना, दावों और सरकारी सहायता को समझने में मदद कर सकता हूँ।\n\nआज मैं आपकी क्या सहायता कर सकता हूँ?',
};

const SUGGESTED_QUESTIONS = {
  en: [
    'What is PMFBY?',
    'What is RWBCIS?',
    'How is RWBCIS different from PMFBY?',
    'How does weather-based crop insurance work?',
    'Which weather conditions are covered?',
    'Is RWBCIS available in my district?',
    'How is the RWBCIS premium calculated?',
    'How are weather-based claims calculated?',
    'How can I apply for RWBCIS?',
    'How can I report crop loss?',
  ],
  hi: [
    'पीएमएफबीवाई (PMFBY) क्या है?',
    'आरडब्ल्यूबीसीआईएस (RWBCIS) क्या है?',
    'RWBCIS और PMFBY में क्या अंतर है?',
    'मौसम आधारित फसल बीमा कैसे काम करता है?',
    'कौन सी मौसम स्थितियां कवर होती हैं?',
    'क्या मेरे जिले में RWBCIS उपलब्ध है?',
    'RWBCIS प्रीमियम की गणना कैसे होती है?',
    'मौसम आधारित दावे कैसे तय होते हैं?',
    'मैं RWBCIS के लिए आवेदन कैसे करूं?',
    'मैं फसल क्षति की सूचना कैसे दूं?',
  ],
};

// Extensible registry for future Indian regional languages
const SUPPORTED_CHAT_LANGUAGES = [
  { code: 'en', label: 'English', speechLang: 'en-IN' },
  { code: 'hi', label: 'हिन्दी', speechLang: 'hi-IN' },
];

export default function DhaanChatbot() {
  const { language: portalLanguage } = usePortal();
  const [open, setOpen] = useState(false);
  const [chatLang, setChatLang] = useState(portalLanguage === 'hi' ? 'hi' : 'en');
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [backendStatus, setBackendStatus] = useState({ checked: false, reachable: false, configured: false, provider: 'none' });
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [listening, setListening] = useState(false);

  const recognitionRef = useRef(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  const hasSpeechRec =
    typeof window !== 'undefined' &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  const hasSpeechSynth =
    typeof window !== 'undefined' && typeof window.speechSynthesis !== 'undefined';

  // Sync default language when portal language changes (before user interacts)
  useEffect(() => {
    setChatLang(portalLanguage === 'hi' ? 'hi' : 'en');
  }, [portalLanguage]);

  // Check backend RAG API health when opened
  useEffect(() => {
    if (!open) return;
    let active = true;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('offline'))))
      .then((data) => {
        if (active) {
          setBackendStatus({
            checked: true,
            reachable: true,
            configured: Boolean(data.configured),
            provider: data.provider || 'none',
          });
        }
      })
      .catch(() => {
        if (active) {
          setBackendStatus({
            checked: true,
            reachable: false,
            configured: false,
            provider: 'none',
          });
        }
      });
    setTimeout(() => inputRef.current?.focus(), 100);
    return () => {
      active = false;
    };
  }, [open]);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, open]);

  // Stop speech when closed
  useEffect(() => {
    if (!open) {
      if (hasSpeechSynth) window.speechSynthesis.cancel();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      setListening(false);
    }
  }, [open, hasSpeechSynth]);

  const speakText = (text) => {
    if (!voiceEnabled || !hasSpeechSynth || !text) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const langCfg = SUPPORTED_CHAT_LANGUAGES.find((l) => l.code === chatLang);
    utter.lang = langCfg?.speechLang || 'en-IN';
    window.speechSynthesis.speak(utter);
  };

  const toggleVoiceInput = () => {
    if (!hasSpeechRec) return;
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SpeechRec();
    const langCfg = SUPPORTED_CHAT_LANGUAGES.find((l) => l.code === chatLang);
    rec.lang = langCfg?.speechLang || 'en-IN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
      setListening(false);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);

    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  };

  const sendMessage = async (textOverride) => {
    const content = String(textOverride ?? input).trim();
    if (!content || loading) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      content,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: chatLang,
          messages: nextHistory
            .filter((m) => m.role === 'user' || (m.role === 'assistant' && !m.isError))
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'assistant',
            isError: true,
            isUnconfigured: data.configured === false,
            content:
              data.error ||
              (chatLang === 'hi'
                ? 'AI सेवा अभी उपलब्ध नहीं है। कृपया हेल्पलाइन 14447 पर कॉल करें या आधिकारिक वेब बॉट का उपयोग करें।'
                : 'The AI service is currently unavailable. Please call toll-free Helpline 14447 or use the official PMFBY resources below.'),
            sources: data.sources || [],
            links: data.links || [],
            retrievedSnippets: data.retrievedSnippets || [],
          },
        ]);
        if (data.configured === false) {
          setBackendStatus({
            checked: true,
            reachable: true,
            configured: false,
            provider: 'none',
          });
        }
        return;
      }

      const botMsg = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        sources: data.sources || [],
        links: data.links || [],
        provider: data.provider,
      };
      setMessages((prev) => [...prev, botMsg]);
      speakText(data.reply);
    } catch {
      setBackendStatus({
        checked: true,
        reachable: false,
        configured: false,
        provider: 'none',
      });
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          isError: true,
          content:
            chatLang === 'hi'
              ? 'चैट बैकएंड सर्वर (npm run chat-api) से कनेक्शन नहीं हो सका। तत्काल सहायता के लिए कृपया टोल-फ्री हेल्पलाइन 14447 पर कॉल करें या आधिकारिक पीएमएफबीवाई एआई बॉट खोलें।'
              : 'Unable to reach the local chat API server (start it with "npm run chat-api" and configure GEMINI_API_KEY or OPENAI_API_KEY in .env). For immediate help, call Helpline 14447 or open the official PMFBY Web AI Bot.',
          links: [
            { label: 'Official PMFBY Web AI Bot', url: OFFICIAL_LINKS.webAiBot, internal: false },
            { label: 'Report Crop Loss', url: OFFICIAL_LINKS.cropLoss, internal: false },
            { label: 'Tutorials & Learning Centre', url: '/tutorials', internal: true },
          ],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    if (hasSpeechSynth) window.speechSynthesis.cancel();
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <>
      {/* Floating Magnetic Launcher Button */}
      {!open && (
        <MagneticButton
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open DHAAN AI Assistant chatbot"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 rounded-sm border border-[#204B37] bg-[#204B37] px-3.5 sm:px-4 py-2.5 text-[#FFFFFF] hover:bg-[#204B37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#204B37] transition-all"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#FFFFFF] text-[#204B37]">
            <Bot className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
          </span>
          <span className="hidden sm:inline text-xs font-medium tracking-wide uppercase">
            DHAAN AI Assistant
          </span>
          <span className="inline-flex items-center gap-1 rounded-sm bg-[#204B37] px-2 py-1 text-[#FFFFFF]" aria-hidden="true">
            <Mic className="w-3.5 h-3.5" strokeWidth={1.5} />
            <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
          </span>
        </MagneticButton>
      )}

      {/* Open Chat Window (Origin-Aware from Bottom-Right Launcher) */}
      <OriginAwareMenu
        open={open}
        origin="bottom-right"
        role="dialog"
        aria-modal="false"
        aria-label="DHAAN AI Assistant"
        className="fixed bottom-3 right-3 left-3 sm:left-auto sm:bottom-5 sm:right-5 z-50 flex flex-col sm:w-[400px] max-w-[100vw] h-[min(610px,calc(100vh-2rem))] rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] overflow-hidden"
      >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b border-[#C9D8C7] bg-[#204B37] px-4 py-3 text-[#FFFFFF]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-[#204B37] text-[#FFFFFF] shrink-0">
                <Bot className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="font-serif-editorial text-lg font-medium truncate text-[#FFFFFF] leading-tight">DHAAN AI Assistant</h2>
                <p className="text-[11px] text-[#B8CEB5] truncate">
                  {!backendStatus.checked
                    ? 'Checking service status...'
                    : backendStatus.reachable && backendStatus.configured
                    ? `Connected • RAG (${backendStatus.provider.toUpperCase()})`
                    : backendStatus.reachable && !backendStatus.configured
                    ? 'API key setup required (.env)'
                    : 'Chat backend offline'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {/* Language Selector */}
              <div className="inline-flex items-center gap-1 rounded-sm border border-[#FFFFFF]/25 bg-[#FFFFFF]/10 px-1.5 py-0.5">
                <Globe className="w-3 h-3 text-[#B8CEB5]" strokeWidth={1.5} aria-hidden="true" />
                <label htmlFor="chat-lang" className="sr-only">
                  Chatbot language
                </label>
                <select
                  id="chat-lang"
                  value={chatLang}
                  onChange={(e) => setChatLang(e.target.value)}
                  className="bg-transparent text-[11px] font-medium text-[#FFFFFF] focus:outline-none cursor-pointer"
                >
                  {SUPPORTED_CHAT_LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code} className="text-[#204B37]">
                      {l.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Voice read-aloud toggle (SquashToggle when supported) */}
              {hasSpeechSynth && (
                <SquashToggle
                  size="sm"
                  checked={voiceEnabled}
                  onChange={(next) => {
                    if (!next) window.speechSynthesis.cancel();
                    setVoiceEnabled(next);
                  }}
                  ariaLabel={voiceEnabled ? 'Mute voice replies' : 'Enable voice replies'}
                />
              )}

              {messages.length > 0 && (
                <HoldToConfirmButton
                  onConfirm={clearChat}
                  holdDurationMs={750}
                  label="Clear"
                  holdingLabel="Hold..."
                  confirmedLabel="Cleared"
                  variant="danger"
                  title="Hold to clear conversation"
                  className="px-2 py-1 text-[10px] font-bold"
                />
              )}

              <button
                type="button"
                onClick={() => setOpen(false)}
                title="Close assistant"
                aria-label="Close DHAAN AI Assistant"
                className="rounded-sm p-1.5 text-[#FFFFFF] hover:bg-[#FFFFFF]/15"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto bg-[#FFFFFF] p-3.5 space-y-3 portal-scroll">
            {/* Welcome bubble */}
            <div className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-3.5 text-xs sm:text-[13px] leading-relaxed text-[#204B37] whitespace-pre-line">
              {WELCOME_MESSAGE[chatLang]}
            </div>

            {/* Setup transparency note if AI API key is not configured */}
            {backendStatus.checked && !backendStatus.configured && messages.length === 0 && (
              <div className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-3 py-2 text-[11px] leading-relaxed text-[#204B37] flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-[#204B37] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <strong>Backend AI Setup Note:</strong>{' '}
                  {backendStatus.reachable
                    ? 'Start with a server-side GEMINI_API_KEY or OPENAI_API_KEY in .env to enable live LLM generation.'
                    : 'Run "npm run chat-api" with GEMINI_API_KEY or OPENAI_API_KEY in .env to enable live RAG responses.'}{' '}
                  You can still ask questions to retrieve verified official PMFBY references.
                </div>
              </div>
            )}

            {/* Suggested questions (shown at start of conversation) */}
            {messages.length === 0 && (
              <div className="space-y-1.5 pt-1">
                <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#6F9272] px-1">
                  {chatLang === 'hi' ? 'सुझाए गए प्रश्न' : 'Suggested Questions'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_QUESTIONS[chatLang].map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendMessage(q)}
                      className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-3 py-1.5 text-left text-xs font-medium text-[#204B37] hover:border-[#204B37] hover:text-[#204B37] transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Conversation history */}
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-sm px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                      isUser
                        ? 'border border-[#204B37] bg-[#204B37] text-[#FFFFFF]'
                        : msg.isError
                        ? 'border border-[#792E46]/40 bg-[#F3E7EA] text-[#5E2135]'
                        : 'border border-[#C9D8C7] bg-[#FFFFFF] text-[#204B37]'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.content}</p>

                    {/* Verified RAG snippets when API key isn't configured yet */}
                    {msg.retrievedSnippets?.length > 0 && (
                      <div className="mt-2.5 space-y-2 border-t border-[#C9D8C7] pt-2">
                        <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#204B37] flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#204B37]" strokeWidth={1.5} />
                          Retrieved Official Guidance
                        </p>
                        {msg.retrievedSnippets.slice(0, 2).map((snip) => (
                          <div
                            key={snip.title}
                            className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF]/50 p-2.5 text-xs text-[#204B37]"
                          >
                            <p className="font-semibold text-[#204B37]">{snip.title}</p>
                            <p className="mt-1 text-[11px] leading-relaxed text-[#204B37]/75">
                              {snip.content}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Quick Action Links */}
                    {msg.links?.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-[#C9D8C7]/60 pt-2">
                        {msg.links.map((link) =>
                          link.internal ? (
                            <Link
                              key={link.url}
                              to={link.url}
                              onClick={() => setOpen(false)}
                              className="inline-flex items-center gap-1 rounded-sm border border-[#204B37]/40 bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-medium text-[#204B37] hover:bg-[#204B37] hover:text-[#FFFFFF] transition-colors"
                            >
                              <span>{link.label}</span>
                            </Link>
                          ) : (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-sm border border-[#204B37]/40 bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-medium text-[#204B37] hover:bg-[#204B37] hover:text-[#FFFFFF] transition-colors"
                            >
                              <span>{link.label}</span>
                              <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
                            </a>
                          )
                        )}
                      </div>
                    )}

                    {/* Sources */}
                    {msg.sources?.length > 0 && !msg.isError && (
                      <p className="mt-2 text-[10px] text-[#6F9272]">
                        Sources: {msg.sources.map((s) => s.source).join(' • ')}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-3.5 py-2.5 text-xs text-[#6F9272]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#204B37]" strokeWidth={1.5} />
                  <span>{chatLang === 'hi' ? 'सत्यापित जानकारी खोज रहे हैं...' : 'Retrieving official guidance...'}</span>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Helpline Strip */}
          <div className="flex items-center justify-between gap-2 border-t border-[#C9D8C7] bg-[#FFFFFF] px-3.5 py-1.5 text-[11px] text-[#204B37]">
            <span className="inline-flex items-center gap-1 font-medium">
              <Phone className="w-3 h-3 text-[#792E46]" strokeWidth={1.5} />
              Human Help:{' '}
              <a href={`tel:${OFFICIAL_LINKS.helplineNumber}`} className="font-semibold text-[#792E46] hover:underline">
                14447
              </a>
            </span>
            <a
              href={OFFICIAL_LINKS.webAiBot}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#204B37] hover:underline"
            >
              <span>Official Web Bot</span>
              <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
            </a>
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleFormSubmit}
            className="flex items-center gap-2 border-t border-[#C9D8C7] bg-[#FFFFFF] p-2.5"
          >
            <label htmlFor="dhaan-chat-input" className="sr-only">
              Type your crop insurance question
            </label>
            <input
              id="dhaan-chat-input"
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                chatLang === 'hi'
                  ? 'अपना प्रश्न लिखें...'
                  : 'Ask about PMFBY, premiums, crop loss...'
              }
              className="flex-1 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF]/40 px-3 py-2 text-sm text-[#204B37] placeholder:text-[#5A6B5E] focus:border-[#204B37] focus:bg-[#FFFFFF] focus:outline-none"
            />
            {hasSpeechRec && (
              <button
                type="button"
                onClick={toggleVoiceInput}
                title={listening ? 'Stop voice input' : 'Speak question'}
                aria-label={listening ? 'Stop voice input' : 'Speak question'}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-sm border transition-colors shrink-0 ${
                  listening
                    ? 'border-[#792E46] bg-[#F3E7EA] text-[#5E2135]'
                    : 'border-[#C9D8C7] bg-[#FFFFFF]/40 text-[#204B37] hover:bg-[#FFFFFF]'
                }`}
              >
                {listening ? <MicOff className="w-4 h-4" strokeWidth={1.5} /> : <Mic className="w-4 h-4" strokeWidth={1.5} />}
              </button>
            )}
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[#204B37] text-[#FFFFFF] hover:bg-[#183829] disabled:opacity-45 transition-colors shrink-0"
            >
              <Send className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </form>
      </OriginAwareMenu>
    </>
  );
}
