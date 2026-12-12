import { useCallback, useEffect, useRef, useState } from 'react';
import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { SUPPORTED_LANGUAGES } from '../i18n';
import { AI_ASSISTANT_LOCALES, type SupportedLangCode } from '../data/aiAssistantLocales';
import { QAR_TO_INR_RATE, REGIONAL_HUBS } from '../data/lspData';
import {
  generateAdvisorReply,
  type AdvisorContextMemory
} from '../utils/aiAdvisorEngine';
import {
  ArrowRightIcon,
  CloseIcon,
  MicIcon,
  SparklesIcon,
  VolumeIcon
} from './Icons';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  speechSummary?: string;
  actionLink?: string;
  actionLabel?: string;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

const VoiceAiAssistant: FC = () => {
  const { i18n } = useTranslation();
  const navigate = useNavigate();

  const rawLang = (i18n.language || 'en').split('-')[0] as SupportedLangCode;
  const langCode: SupportedLangCode = AI_ASSISTANT_LOCALES[rawLang] ? rawLang : 'en';
  const pack = AI_ASSISTANT_LOCALES[langCode];

  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'guided' | 'chat'>('chat');
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [handsFree, setHandsFree] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [inputText, setInputText] = useState('');

  // Smart conversation memory for logical advisor follow-ups
  const [memory, setMemory] = useState<AdvisorContextMemory>({
    amountInr: 300000,
    tenureMonths: 24,
    role: 'nri',
    hubCode: 'MAA-LSP-01'
  });

  // Guided Interview State (AI asks the user 4 questions)
  const [qStep, setQStep] = useState<number>(1); // 1..4, 5 = summary ready
  const [answers, setAnswers] = useState<{
    role: 'nri' | 'resident';
    loanType: 'qard' | 'education' | 'murabaha' | 'ijarah';
    amount: number;
    tenure: number;
    hubCode: string;
  }>({
    role: 'nri',
    loanType: 'qard',
    amount: 300000,
    tenure: 24,
    hubCode: 'MAA-LSP-01'
  });

  // Free-form Logical Advisor Chat History
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'welcome', sender: 'ai', text: pack.welcome, speechSummary: pack.welcome }
  ]);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const startListeningRef = useRef<() => void>(() => {});

  const speakText = useCallback(
    (text: string, force = false, listenAfter = false) => {
      if (!force && !voiceEnabled) return;
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

      window.speechSynthesis.cancel();
      const cleanSpeech = text.replace(/[•[\]*]/g, ' ').replace(/\s+/g, ' ').trim();
      const utterance = new SpeechSynthesisUtterance(cleanSpeech);
      utterance.lang = pack.speechLang;
      utterance.rate = 0.96;

      const voices = window.speechSynthesis.getVoices();
      const targetLangs = [pack.speechLang, ...pack.fallbackSpeechLangs];
      for (const candidate of targetLangs) {
        const match = voices.find((v) =>
          v.lang.toLowerCase().startsWith(candidate.toLowerCase())
        );
        if (match) {
          utterance.voice = match;
          utterance.lang = match.lang;
          break;
        }
      }

      if (listenAfter && handsFree) {
        utterance.onend = () => {
          startListeningRef.current();
        };
      }

      window.speechSynthesis.speak(utterance);
    },
    [handsFree, pack.fallbackSpeechLangs, pack.speechLang, voiceEnabled]
  );

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      recognitionRef.current?.stop();
    };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, qStep, isOpen]);

  const handleLanguageSwitch = (code: SupportedLangCode) => {
    i18n.changeLanguage(code);
    const nextPack = AI_ASSISTANT_LOCALES[code];
    setMessages((prev) => [
      ...prev,
      { id: `lang-${Date.now()}`, sender: 'ai', text: nextPack.welcome, speechSummary: nextPack.welcome }
    ]);
    if (voiceEnabled && isOpen) {
      setTimeout(() => {
        const textToSpeak =
          mode === 'guided' && qStep <= 4
            ? nextPack[`q${qStep}Prompt` as 'q1Prompt']
            : nextPack.welcome;
        speakText(textToSpeak, true);
      }, 150);
    }
  };

  const getCurrentQuestionText = () => {
    if (qStep === 1) return pack.q1Prompt;
    if (qStep === 2) return pack.q2Prompt;
    if (qStep === 3) return pack.q3Prompt;
    if (qStep === 4) return pack.q4Prompt;
    return pack.summaryPrefix;
  };

  const handleOpenAssistant = () => {
    setIsOpen(true);
    if (voiceEnabled) {
      const prompt = mode === 'guided' ? getCurrentQuestionText() : pack.welcome;
      speakText(prompt);
    }
  };

  const handleGuidedSelect = (stepNum: number, patch: Partial<typeof answers>) => {
    const updated = { ...answers, ...patch };
    setAnswers(updated);
    const nextStep = stepNum + 1;
    setQStep(nextStep);

    if (nextStep === 2) speakText(pack.q2Prompt, false, handsFree);
    else if (nextStep === 3) speakText(pack.q3Prompt, false, handsFree);
    else if (nextStep === 4) speakText(pack.q4Prompt, false, handsFree);
    else if (nextStep === 5) {
      const emi = Math.round(
        (updated.loanType === 'murabaha' ? updated.amount * 1.045 : updated.amount) /
          updated.tenure
      );
      speakText(`${pack.summaryPrefix} ₹${emi.toLocaleString('en-IN')} per month, 0% interest.`);
    }
  };

  const handleAdvisorQuery = useCallback(
    (rawInput: string) => {
      const trimmed = rawInput.trim();
      if (!trimmed) return;

      // Smart Guided Mode voice/text NLU
      if (mode === 'guided' && qStep <= 4) {
        const lower = trimmed.toLowerCase();
        if (qStep === 1) {
          const isResident =
            /resident|india|भारत|இந்தியா|ഇന്ത്യ|భారత్|بھارت|ಭಾರತ/.test(lower) &&
            !/qatar|nri|கத்தார்|क़तर|ഖത്തർ|ఖతార్|قطر|ಕತಾರ್/.test(lower);
          handleGuidedSelect(1, { role: isResident ? 'resident' : 'nri' });
          setInputText('');
          return;
        }
        if (qStep === 2) {
          const loanType = /edu|school|college|கல்வி|शिक्षा|വിദ്യാഭ്യാസ|విద్య|تعلیم|ಶಿಕ್ಷಣ/.test(lower)
            ? 'education'
            : /home|house|land|murabaha|வீடு|घर|വീട്|ఇల్లు|گھر|ಮನೆ/.test(lower)
            ? 'murabaha'
            : /car|auto|ev|vehicle|வாகனம்|वाहन|വാഹനം|వాహనం|گاڑی|ವಾಹನ/.test(lower)
            ? 'ijarah'
            : 'qard';
          handleGuidedSelect(2, { loanType });
          setInputText('');
          return;
        }
        if (qStep === 3) {
          const numMatch = lower.match(/\d+(?:\.\d+)?/);
          let parsedAmt = 300000;
          if (numMatch) {
            const val = parseFloat(numMatch[0]);
            parsedAmt = val <= 100 ? Math.round(val * 100000) : Math.round(val);
          }
          handleGuidedSelect(3, {
            amount: Math.min(7500000, Math.max(25000, parsedAmt)),
            tenure: 24
          });
          setInputText('');
          return;
        }
        if (qStep === 4) {
          const hub = /kochi|kerala|கொச்சி|कोच्चि|കൊച്ചി|కొచ్చి|کوچی|ಕೊಚ್ಚಿ/.test(lower)
            ? 'COK-LSP-02'
            : /hyderabad|telangana|ஹைதராபாத்|हैदराबाद|ഹൈദരാബാദ്|హైదరాబాద్|حیدرآباد|ಹೈದರಾಬಾದ್/.test(lower)
            ? 'HYD-LSP-03'
            : /bengaluru|bangalore|karnataka|பெங்களூரு|बेंगलुरु|ബെംഗളൂരു|బెంగళూరు|بنگلورو|ಬೆಂಗಳೂರು/.test(lower)
            ? 'BLR-LSP-04'
            : /mumbai|lucknow|delhi|up|மும்பை|मुंबई|മുംബൈ|ముంబై|ممبئی|ಮುಂಬೈ/.test(lower)
            ? 'BOM-LSP-05'
            : 'MAA-LSP-01';
          handleGuidedSelect(4, { hubCode: hub });
          setInputText('');
          return;
        }
      }

      // Free-form Logical Advisor Mode
      const reply = generateAdvisorReply(trimmed, langCode, memory);
      setMemory(reply.updatedMemory);

      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
        {
          id: `a-${Date.now() + 1}`,
          sender: 'ai',
          text: reply.text,
          speechSummary: reply.speechSummary,
          actionLink: reply.actionLink,
          actionLabel: reply.actionLabel
        }
      ]);
      setInputText('');
      speakText(reply.speechSummary, false, handsFree);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [handsFree, langCode, memory, mode, qStep, speakText]
  );

  const startListening = useCallback(() => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setVoiceNotice('Voice recognition requires Chrome/Edge microphone access. You can type or tap quick questions below.');
      return;
    }

    setVoiceNotice(null);
    const recognition = new Ctor();
    recognition.lang = pack.speechLang;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setInputText(transcript);
        handleAdvisorQuery(transcript);
      }
    };

    recognition.onerror = () => {
      setIsListening(false);
      setVoiceNotice(`Microphone unavailable or denied (${pack.speechLang}). You can still type questions below.`);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  }, [handleAdvisorQuery, pack.speechLang]);

  useEffect(() => {
    startListeningRef.current = startListening;
  }, [startListening]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    startListening();
  };

  const selectedHub =
    REGIONAL_HUBS.find((h) => h.hubCode === answers.hubCode) || REGIONAL_HUBS[0];
  const totalRepayable =
    answers.loanType === 'murabaha' ? Math.round(answers.amount * 1.045) : answers.amount;
  const monthlyEmi = Math.round(totalRepayable / answers.tenure);
  const qarBacking = Math.round(answers.amount / QAR_TO_INR_RATE);
  const isRtl = langCode === 'ur';

  const quickAdvisorPrompts = [
    { label: 'How Website Works + PDF', query: 'How does this website work and where is the terms PDF for approval?' },
    { label: 'EMI for 5 lakh (36 mo)', query: 'Calculate 5 lakh loan for 36 months for home' },
    { label: 'Convert 4000 QAR', query: 'Convert 4000 QAR to INR' },
    { label: 'About Us & History', query: 'Tell me the history of creation and about us' },
    { label: 'Who We Are', query: 'Who we are and leadership structure' },
    { label: 'Contact & Hubs', query: 'Contact us phone number and Doha India offices' }
  ];

  return (
    <>
      {/* Floating Launcher */}
      {!isOpen && (
        <button
          onClick={handleOpenAssistant}
          aria-label={pack.launcherLabel}
          style={{
            position: 'fixed',
            bottom: '1.35rem',
            right: isRtl ? 'auto' : '1.35rem',
            left: isRtl ? '1.35rem' : 'auto',
            zIndex: 1500,
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            background: 'linear-gradient(135deg, var(--qib-blue-dark) 0%, var(--qib-blue) 100%)',
            color: '#FFFFFF',
            border: '2px solid var(--qib-gold)',
            borderRadius: '999px',
            padding: '0.85rem 1.3rem',
            boxShadow: '0 12px 32px rgba(0, 35, 70, 0.35)',
            cursor: 'pointer',
            fontWeight: 700,
            fontSize: '0.92rem'
          }}
        >
          <SparklesIcon size={18} color="#FCE8A6" />
          <span>{pack.launcherLabel}</span>
          <span
            style={{
              background: 'var(--qib-gold)',
              color: '#002442',
              borderRadius: '999px',
              padding: '0.12rem 0.48rem',
              fontSize: '0.7rem',
              fontWeight: 800
            }}
          >
            AI + Voice
          </span>
        </button>
      )}

      {/* Assistant Drawer */}
      {isOpen && (
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          style={{
            position: 'fixed',
            bottom: '1.1rem',
            right: isRtl ? 'auto' : '1.1rem',
            left: isRtl ? '1.1rem' : 'auto',
            width: 'min(440px, calc(100vw - 1.5rem))',
            maxHeight: 'min(670px, calc(100vh - 2.5rem))',
            background: '#FFFFFF',
            borderRadius: '18px',
            boxShadow: '0 24px 64px rgba(0, 24, 52, 0.32)',
            border: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            zIndex: 1600
          }}
        >
          {/* Header */}
          <div style={{ background: 'linear-gradient(135deg, #002D52 0%, #005B9A 100%)', color: '#FFFFFF', padding: '0.9rem 1.05rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.45rem', marginBottom: '0.55rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(198,156,44,0.22)', border: '1px solid var(--qib-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <SparklesIcon size={17} color="#FCE8A6" />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.94rem', lineHeight: 1.2 }}>{pack.title}</div>
                  <div style={{ fontSize: '0.68rem', color: '#B7D4EE' }}>{pack.subtitle}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <button
                  onClick={() => setHandsFree(!handsFree)}
                  title="Auto-listen after AI speaks"
                  style={{
                    padding: '0.26rem 0.5rem',
                    borderRadius: '6px',
                    border: '1px solid rgba(255,255,255,0.25)',
                    background: handsFree ? 'var(--qib-gold)' : 'rgba(255,255,255,0.1)',
                    color: handsFree ? '#002442' : '#FFFFFF',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {handsFree ? 'Hands-Free: ON' : 'Hands-Free'}
                </button>
                <button
                  onClick={() => {
                    const next = !voiceEnabled;
                    setVoiceEnabled(next);
                    if (!next && 'speechSynthesis' in window) window.speechSynthesis.cancel();
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    padding: '0.26rem 0.5rem',
                    borderRadius: '6px',
                    border: '1px solid rgba(255,255,255,0.25)',
                    background: voiceEnabled ? 'rgba(13, 148, 104, 0.35)' : 'rgba(255,255,255,0.1)',
                    color: '#FFFFFF',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  <VolumeIcon size={12} />
                  <span>{voiceEnabled ? pack.speakOn : pack.speakOff}</span>
                </button>
                <button
                  onClick={() => {
                    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                    recognitionRef.current?.stop();
                    setIsOpen(false);
                  }}
                  aria-label="Close Assistant"
                  style={{ background: 'rgba(255,255,255,0.14)', border: 'none', color: '#FFFFFF', borderRadius: '6px', padding: '0.28rem', cursor: 'pointer' }}
                >
                  <CloseIcon size={16} />
                </button>
              </div>
            </div>

            {/* 7-Language Voice Selector */}
            <div style={{ display: 'flex', gap: '0.3rem', overflowX: 'auto', paddingBottom: '0.15rem', scrollbarWidth: 'none' }}>
              {SUPPORTED_LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => handleLanguageSwitch(l.code as SupportedLangCode)}
                  style={{
                    padding: '0.18rem 0.55rem',
                    borderRadius: '999px',
                    border: '1px solid rgba(255,255,255,0.22)',
                    background: langCode === l.code ? 'var(--qib-gold)' : 'rgba(255,255,255,0.08)',
                    color: langCode === l.code ? '#002442' : '#E2EDF7',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mode Tabs */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', background: 'var(--bg-main)', padding: '0.35rem', gap: '0.35rem', borderBottom: '1px solid var(--border)' }}>
            <button
              onClick={() => setMode('chat')}
              style={{
                padding: '0.5rem',
                borderRadius: '8px',
                border: 'none',
                fontWeight: 700,
                fontSize: '0.8rem',
                cursor: 'pointer',
                background: mode === 'chat' ? '#FFFFFF' : 'transparent',
                color: mode === 'chat' ? 'var(--qib-blue-dark)' : 'var(--text-secondary)',
                boxShadow: mode === 'chat' ? 'var(--shadow-sm)' : 'none'
              }}
            >
              {pack.modeChat} (Advisor)
            </button>
            <button
              onClick={() => {
                setMode('guided');
                speakText(getCurrentQuestionText());
              }}
              style={{
                padding: '0.5rem',
                borderRadius: '8px',
                border: 'none',
                fontWeight: 700,
                fontSize: '0.8rem',
                cursor: 'pointer',
                background: mode === 'guided' ? '#FFFFFF' : 'transparent',
                color: mode === 'guided' ? 'var(--qib-blue-dark)' : 'var(--text-secondary)',
                boxShadow: mode === 'guided' ? 'var(--shadow-sm)' : 'none'
              }}
            >
              {pack.modeGuided} (4-Step)
            </button>
          </div>

          {/* Body */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', background: '#F8FAFC', display: 'grid', gap: '0.85rem' }}>
            {mode === 'guided' ? (
              <div>
                {qStep <= 4 ? (
                  <div style={{ background: '#FFFFFF', borderRadius: '12px', padding: '1rem', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                      <span className="badge-zero">AI INTERVIEW • {qStep}/4</span>
                      <button
                        onClick={() => speakText(getCurrentQuestionText(), true)}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', background: 'var(--qib-blue-soft)', color: 'var(--qib-blue)', border: 'none', borderRadius: '6px', padding: '0.25rem 0.55rem', fontSize: '0.72rem', fontWeight: 700, cursor: 'pointer' }}
                      >
                        <VolumeIcon size={13} />
                        <span>{pack.replayAudio}</span>
                      </button>
                    </div>
                    <p style={{ fontWeight: 700, fontSize: '0.93rem', color: 'var(--qib-blue-dark)', marginBottom: '0.9rem', lineHeight: 1.55 }}>
                      {getCurrentQuestionText()}
                    </p>

                    <div style={{ display: 'grid', gap: '0.5rem' }}>
                      {qStep === 1 &&
                        pack.q1Options.map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => handleGuidedSelect(1, { role: opt.value })}
                            style={{ padding: '0.7rem 0.9rem', borderRadius: '8px', border: '1.5px solid var(--qib-blue)', background: 'var(--qib-blue-soft)', color: 'var(--qib-blue-dark)', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', textAlign: 'start' }}
                          >
                            {opt.label}
                          </button>
                        ))}
                      {qStep === 2 &&
                        pack.q2Options.map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => handleGuidedSelect(2, { loanType: opt.value })}
                            style={{ padding: '0.7rem 0.9rem', borderRadius: '8px', border: '1.5px solid var(--qib-blue)', background: 'var(--qib-blue-soft)', color: 'var(--qib-blue-dark)', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', textAlign: 'start' }}
                          >
                            {opt.label}
                          </button>
                        ))}
                      {qStep === 3 &&
                        pack.q3Options.map((opt) => (
                          <button
                            key={opt.label}
                            onClick={() => handleGuidedSelect(3, { amount: opt.amount, tenure: opt.tenure })}
                            style={{ padding: '0.7rem 0.9rem', borderRadius: '8px', border: '1.5px solid var(--qib-blue)', background: 'var(--qib-blue-soft)', color: 'var(--qib-blue-dark)', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', textAlign: 'start' }}
                          >
                            {opt.label}
                          </button>
                        ))}
                      {qStep === 4 &&
                        pack.q4Options.map((opt) => (
                          <button
                            key={opt.hubCode}
                            onClick={() => handleGuidedSelect(4, { hubCode: opt.hubCode })}
                            style={{ padding: '0.7rem 0.9rem', borderRadius: '8px', border: '1.5px solid var(--qib-blue)', background: 'var(--qib-blue-soft)', color: 'var(--qib-blue-dark)', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', textAlign: 'start' }}
                          >
                            {opt.label}
                          </button>
                        ))}
                    </div>
                  </div>
                ) : (
                  <div style={{ background: '#FFFFFF', borderRadius: '12px', padding: '1rem', border: '1.5px solid var(--qib-gold)', boxShadow: 'var(--shadow-sm)' }}>
                    <div style={{ fontWeight: 800, color: 'var(--qib-blue-dark)', marginBottom: '0.65rem', fontSize: '0.94rem' }}>
                      {pack.summaryPrefix}
                    </div>
                    <div style={{ display: 'grid', gap: '0.45rem', fontSize: '0.83rem', background: 'var(--bg-main)', padding: '0.8rem', borderRadius: '8px', marginBottom: '0.9rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Corridor Role:</span><strong>{answers.role === 'nri' ? 'Qatar NRI Sponsor' : 'India Resident'}</strong></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Facility:</span><strong style={{ textTransform: 'uppercase' }}>{answers.loanType}</strong></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Amount / QAR:</span><strong>₹{answers.amount.toLocaleString('en-IN')} ({qarBacking} QAR)</strong></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Monthly Installment:</span><strong style={{ color: 'var(--success)' }}>₹{monthlyEmi.toLocaleString('en-IN')} × {answers.tenure} mo (0% Riba)</strong></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Indian Partner Hub:</span><strong>{selectedHub.city}</strong></div>
                    </div>
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        navigate(`/apply?amount=${answers.amount}&hub=${answers.hubCode}&type=${answers.loanType}`);
                      }}
                      className="btn-gold"
                      style={{ width: '100%', padding: '0.75rem', fontSize: '0.85rem', marginBottom: '0.5rem' }}
                    >
                      <span>{pack.applyWithAnswers}</span>
                      <ArrowRightIcon size={16} />
                    </button>
                    <button
                      onClick={() => {
                        setQStep(1);
                        speakText(pack.q1Prompt);
                      }}
                      className="btn-outline"
                      style={{ width: '100%', padding: '0.55rem', fontSize: '0.8rem' }}
                    >
                      {pack.restartInterview}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Logical AI Advisor Chat Mode */
              <div style={{ display: 'grid', gap: '0.7rem' }}>
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    style={{
                      justifySelf: msg.sender === 'user' ? 'end' : 'start',
                      maxWidth: '92%',
                      background: msg.sender === 'user' ? 'var(--qib-blue)' : '#FFFFFF',
                      color: msg.sender === 'user' ? '#FFFFFF' : 'var(--text-primary)',
                      padding: '0.8rem 0.95rem',
                      borderRadius: '12px',
                      border: msg.sender === 'user' ? 'none' : '1px solid var(--border)',
                      fontSize: '0.83rem',
                      lineHeight: 1.6,
                      whiteSpace: 'pre-line',
                      boxShadow: msg.sender === 'ai' ? 'var(--shadow-sm)' : 'none'
                    }}
                  >
                    <div>{msg.text}</div>
                    {msg.sender === 'ai' && (
                      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                        <button
                          onClick={() => speakText(msg.speechSummary || msg.text, true)}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', background: 'var(--qib-blue-soft)', color: 'var(--qib-blue)', border: 'none', borderRadius: '5px', padding: '0.22rem 0.5rem', fontSize: '0.7rem', fontWeight: 700, cursor: 'pointer' }}
                        >
                          <VolumeIcon size={12} />
                          <span>{pack.replayAudio}</span>
                        </button>
                        {msg.actionLink && (
                          <button
                            onClick={() => {
                              setIsOpen(false);
                              navigate(msg.actionLink!);
                            }}
                            style={{ background: 'var(--qib-gold-pale)', color: '#8A6914', border: '1px solid rgba(198,156,44,0.35)', borderRadius: '5px', padding: '0.22rem 0.55rem', fontSize: '0.7rem', fontWeight: 700, cursor: 'pointer' }}
                          >
                            {msg.actionLabel || 'Open Page'} →
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))}

                {/* Smart Advisor Chips */}
                <div style={{ marginTop: '0.25rem' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                    {pack.suggestedTitle}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {quickAdvisorPrompts.map((sq) => (
                      <button
                        key={sq.label}
                        onClick={() => handleAdvisorQuery(sq.query)}
                        style={{
                          padding: '0.35rem 0.6rem',
                          borderRadius: '999px',
                          border: '1px solid rgba(0,91,154,0.22)',
                          background: '#FFFFFF',
                          color: 'var(--qib-blue)',
                          fontSize: '0.73rem',
                          fontWeight: 600,
                          cursor: 'pointer'
                        }}
                      >
                        {sq.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div ref={chatEndRef} />
              </div>
            )}

            {voiceNotice && (
              <div style={{ fontSize: '0.74rem', color: '#92400E', background: '#FEF3C7', padding: '0.5rem 0.7rem', borderRadius: '8px' }}>
                {voiceNotice}
              </div>
            )}
          </div>

          {/* Voice + Text Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAdvisorQuery(inputText);
            }}
            style={{
              padding: '0.7rem',
              background: '#FFFFFF',
              borderTop: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem'
            }}
          >
            <button
              type="button"
              onClick={toggleListening}
              title={pack.micListen}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
                padding: '0.6rem 0.75rem',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: '0.78rem',
                background: isListening ? '#DC2626' : 'var(--qib-gold)',
                color: isListening ? '#FFFFFF' : '#002442',
                flexShrink: 0
              }}
            >
              <MicIcon size={15} />
              <span>{isListening ? pack.micListening : pack.micListen}</span>
            </button>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={pack.inputPlaceholder}
              className="qib-input"
              style={{ padding: '0.58rem 0.75rem', fontSize: '0.84rem' }}
            />
            <button
              type="submit"
              className="btn-primary"
              style={{ padding: '0.6rem 0.9rem', fontSize: '0.82rem', flexShrink: 0 }}
            >
              {pack.sendBtn}
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default VoiceAiAssistant;
