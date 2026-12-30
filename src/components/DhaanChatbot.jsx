import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquareText,
  X,
  Send,
  Trash2,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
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
      {/* Floating launcher button */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open DHAAN AI Assistant chatbot"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 rounded-full border-2 border-[#4F7F2B] bg-[#8DBB55] px-4 py-3 text-[#24451F] shadow-xl hover:bg-[#7AA845] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7F2B] transition-all"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#4F7F2B]">
            <Bot className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="hidden sm:inline text-sm font-bold tracking-tight">
            DHAAN AI Assistant
          </span>
          <MessageSquareText className="w-4 h-4 sm:hidden" aria-hidden="true" />
        </button>
      )}

      {/* Open Chat Window */}
      {open && (
        <aside
          role="dialog"
          aria-modal="false"
          aria-label="DHAAN AI Assistant"
          className="fixed bottom-3 right-3 left-3 sm:left-auto sm:bottom-5 sm:right-5 z-50 flex flex-col sm:w-[400px] max-w-[100vw] h-[min(610px,calc(100vh-2rem))] rounded-2xl border border-[#C8D3A8] bg-white shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b border-[#A9B77B] bg-[#DCE8C3] px-4 py-3 text-[#24451F]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8DBB55] text-[#24451F] shrink-0">
                <Bot className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-bold truncate text-[#24451F]">DHAAN AI Assistant</h2>
                <p className="text-[11px] text-[#3D5938] truncate">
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
              <div className="inline-flex items-center gap-1 rounded border border-[#A9B77B] bg-white/80 px-1.5 py-0.5">
                <Globe className="w-3 h-3 text-[#4F7F2B]" aria-hidden="true" />
                <label htmlFor="chat-lang" className="sr-only">
                  Chatbot language
                </label>
                <select
                  id="chat-lang"
                  value={chatLang}
                  onChange={(e) => setChatLang(e.target.value)}
                  className="bg-transparent text-[11px] font-semibold text-[#24451F] focus:outline-none cursor-pointer"
                >
                  {SUPPORTED_CHAT_LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code} className="text-[#24451F]">
                      {l.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Voice read-aloud toggle (only when supported) */}
              {hasSpeechSynth && (
                <button
                  type="button"
                  onClick={() => {
                    if (voiceEnabled) window.speechSynthesis.cancel();
                    setVoiceEnabled((v) => !v);
                  }}
                  title={voiceEnabled ? 'Mute voice replies' : 'Enable voice replies'}
                  aria-label={voiceEnabled ? 'Mute voice replies' : 'Enable voice replies'}
                  className={`rounded p-1.5 transition-colors ${
                    voiceEnabled ? 'bg-[#8DBB55] text-[#24451F]' : 'text-[#24451F] hover:bg-[#E9EFDA]'
                  }`}
                >
                  {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
              )}

              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={clearChat}
                  title="Clear chat"
                  aria-label="Clear chat conversation"
                  className="rounded p-1.5 text-[#24451F] hover:bg-[#E9EFDA]"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={() => setOpen(false)}
                title="Close assistant"
                aria-label="Close DHAAN AI Assistant"
                className="rounded p-1.5 text-[#24451F] hover:bg-[#E9EFDA]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto bg-[#FFF8E5] p-3.5 space-y-3 portal-scroll">
            {/* Welcome bubble */}
            <div className="rounded-xl rounded-tl-sm border border-[#C8D3A8] bg-white p-3.5 text-xs sm:text-[13px] leading-relaxed text-[#24451F] shadow-2xs whitespace-pre-line">
              {WELCOME_MESSAGE[chatLang]}
            </div>

            {/* Setup transparency note if AI API key is not configured */}
            {backendStatus.checked && !backendStatus.configured && messages.length === 0 && (
              <div className="rounded-lg border border-[#8DBB55]/60 bg-[#F5E9B5] px-3 py-2 text-[11px] leading-relaxed text-[#24451F] flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-[#4F7F2B] shrink-0 mt-0.5" />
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
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#4D6648] px-1">
                  {chatLang === 'hi' ? 'सुझाए गए प्रश्न' : 'Suggested Questions'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_QUESTIONS[chatLang].map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendMessage(q)}
                      className="rounded-full border border-[#7AA845]/60 bg-[#F5E9B5] px-3 py-1.5 text-left text-xs font-semibold text-[#24451F] hover:bg-[#8DBB55] transition-colors"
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
                    className={`max-w-[90%] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed shadow-2xs ${
                      isUser
                        ? 'rounded-tr-sm border border-[#A9B77B] bg-[#DCE8C3] text-[#24451F] font-medium'
                        : msg.isError
                        ? 'rounded-tl-sm border border-[#8DBB55]/70 bg-[#F5E9B5] text-[#24451F]'
                        : 'rounded-tl-sm border border-[#C8D3A8] bg-white text-[#24451F]'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.content}</p>

                    {/* Verified RAG snippets when API key isn't configured yet */}
                    {msg.retrievedSnippets?.length > 0 && (
                      <div className="mt-2.5 space-y-2 border-t border-[#8DBB55]/40 pt-2">
                        <p className="text-[11px] font-bold uppercase tracking-wide text-[#24451F] flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#4F7F2B]" />
                          Retrieved Official Guidance
                        </p>
                        {msg.retrievedSnippets.slice(0, 2).map((snip) => (
                          <div
                            key={snip.title}
                            className="rounded-lg border border-[#C8D3A8] bg-white p-2.5 text-xs text-[#24451F]"
                          >
                            <p className="font-bold text-[#24451F]">{snip.title}</p>
                            <p className="mt-1 text-[11px] leading-relaxed text-[#4D6648]">
                              {snip.content}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Quick Action Links */}
                    {msg.links?.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-[#F5E9B5] pt-2">
                        {msg.links.map((link) =>
                          link.internal ? (
                            <Link
                              key={link.url}
                              to={link.url}
                              onClick={() => setOpen(false)}
                              className="inline-flex items-center gap-1 rounded-md border border-[#4F7F2B]/40 bg-[#F5E9B5] px-2.5 py-1 text-[11px] font-semibold text-[#24451F] hover:bg-[#4F7F2B] hover:text-white transition-colors"
                            >
                              <span>{link.label}</span>
                            </Link>
                          ) : (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-md border border-[#4F7F2B]/40 bg-[#F5E9B5] px-2.5 py-1 text-[11px] font-semibold text-[#24451F] hover:bg-[#4F7F2B] hover:text-white transition-colors"
                            >
                              <span>{link.label}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )
                        )}
                      </div>
                    )}

                    {/* Sources */}
                    {msg.sources?.length > 0 && !msg.isError && (
                      <p className="mt-2 text-[10px] text-[#4D6648]">
                        Sources: {msg.sources.map((s) => s.source).join(' • ')}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-xl rounded-tl-sm border border-[#C8D3A8] bg-white px-3.5 py-2.5 text-xs text-[#4D6648]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#4F7F2B]" />
                  <span>{chatLang === 'hi' ? 'सत्यापित जानकारी खोज रहे हैं...' : 'Retrieving official guidance...'}</span>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Helpline Strip */}
          <div className="flex items-center justify-between gap-2 border-t border-[#C8D3A8] bg-[#F5E9B5] px-3.5 py-1.5 text-[11px] text-[#24451F]">
            <span className="inline-flex items-center gap-1 font-medium">
              <Phone className="w-3 h-3 text-[#4F7F2B]" />
              Human Help:{' '}
              <a href={`tel:${OFFICIAL_LINKS.helplineNumber}`} className="font-bold hover:underline">
                14447
              </a>
            </span>
            <a
              href={OFFICIAL_LINKS.webAiBot}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#4F7F2B] hover:underline"
            >
              <span>Official Web Bot</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleFormSubmit}
            className="flex items-center gap-2 border-t border-[#C8D3A8] bg-white p-2.5"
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
              className="flex-1 rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] px-3 py-2 text-sm text-[#24451F] focus:border-[#4F7F2B] focus:bg-white focus:outline-none"
            />
            {hasSpeechRec && (
              <button
                type="button"
                onClick={toggleVoiceInput}
                title={listening ? 'Stop voice input' : 'Speak question'}
                aria-label={listening ? 'Stop voice input' : 'Speak question'}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors shrink-0 ${
                  listening
                    ? 'border-[#7D4447] bg-[#F5E9B5] text-[#7D4447]'
                    : 'border-[#C8D3A8] bg-[#FFF8E5] text-[#4F7F2B] hover:bg-[#F5E9B5]'
                }`}
              >
                {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            )}
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#4F7F2B] text-white hover:bg-[#3E6621] disabled:opacity-45 transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
