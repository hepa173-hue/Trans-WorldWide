import React, { useState, useEffect } from 'react';
import { X, Send, Bot, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

interface ChatbotWidgetProps {
  onOpenQuote?: () => void;
  isLightMode?: boolean;
}

const CHAT_COPY: Record<
  Language,
  {
    openAria: string;
    sendAria: string;
    title: string;
    status: string;
    welcome: string;
    justNow: string;
    placeholder: string;
    quickPrompts: string[];
    defaultReply: string;
    replyQuote: string;
    replyRoutes: string;
    replyFleet: string;
    replyTracking: string;
  }
> = {
  ca: {
    openAria: 'Obrir assistent de Trans Worldwide',
    sendAria: 'Enviar missatge',
    title: 'Trans Worldwide Concierge',
    status: 'Assistent Virtual Actiu',
    welcome: 'Hola! Sóc l’assistent de Trans Worldwide. En què puc ajudar-te?',
    justNow: 'Ara mateix',
    placeholder: 'Escriu la teva consulta logística...',
    quickPrompts: [
      'Quines rutes feu?',
      'Com demanar cotització?',
      'Teniu flota elèctrica?',
      'Puc seguir un paquet?',
    ],
    defaultReply: 'Gràcies per la teva consulta! El nostre equip d’enginyeria logística pot gestionar la teva sol·licitud.',
    replyQuote: 'Pots utilitzar el nostre configurador dinàmic a la pestanya Serveis o polsar "Demanar Cotització" per obtenir una estimació instantània.',
    replyRoutes: 'Connectem més de 140 països mitjançant corredors transeuropeus electrificats, rutes marítimes eòliques a Àsia i enllaços transatlàntics amb Amèrica.',
    replyFleet: 'La nostra flota inclou camions pesants TW E-Tron Hauler de 800V, furgonetes urbanes silencioses i drons autònoms per a càrregues crítiques.',
    replyTracking: 'Pots introduir el codi d’expedició (per exemple, TRK-001) a la pestanya de Seguiment per consultar l’estat en directe.',
  },
  es: {
    openAria: 'Abrir asistente de Trans Worldwide',
    sendAria: 'Enviar mensaje',
    title: 'Trans Worldwide Concierge',
    status: 'Asistente Virtual Activo',
    welcome: '¡Hola! Soy el asistente de Trans Worldwide. ¿En qué puedo ayudarte?',
    justNow: 'Ahora mismo',
    placeholder: 'Escribe tu consulta logística...',
    quickPrompts: [
      '¿Qué rutas operáis?',
      '¿Cómo pedir cotización?',
      '¿Tenéis flota eléctrica?',
      '¿Puedo seguir un envío?',
    ],
    defaultReply: '¡Gracias por tu consulta! Nuestro equipo de ingeniería logística puede gestionar tu solicitud.',
    replyQuote: 'Puedes utilizar nuestro configurador dinámico en la pestaña Servicios o pulsar "Solicitar Cotización" para obtener una oferta instantánea.',
    replyRoutes: 'Conectamos más de 140 países mediante corredores transeuropeos electrificados, rutas marítimas eólicas en Asia y enlaces transatlánticos con América.',
    replyFleet: 'Nuestra flota incluye camiones pesados TW E-Tron Hauler de 800V, furgonetas urbanas silenciosas y drones autónomos para cargas críticas.',
    replyTracking: 'Puedes introducir el código de expedición (por ejemplo, TRK-001) en la pestaña de Seguimiento para consultar su estado en vivo.',
  },
  en: {
    openAria: 'Open Trans Worldwide assistant',
    sendAria: 'Send message',
    title: 'Trans Worldwide Concierge',
    status: 'Virtual Assistant Active',
    welcome: 'Hello! I am the Trans Worldwide assistant. How can I help you today?',
    justNow: 'Just now',
    placeholder: 'Type your logistics question...',
    quickPrompts: [
      'What routes do you cover?',
      'How do I get a quote?',
      'Do you run an electric fleet?',
      'Can I track a shipment?',
    ],
    defaultReply: 'Thank you for reaching out! Our freight engineering team can assist with your operational request.',
    replyQuote: 'You can use our dynamic service configurator in the Services tab or click "Request Quote" for an instant freight estimate.',
    replyRoutes: 'We connect 140+ countries across electrified European trunk lanes, wind-hybrid Asian sea routes, and transatlantic express corridors.',
    replyFleet: 'Our zero-emission fleet features 800V TW E-Tron Hauler trucks, quiet urban pods, and autonomous heavy cargo drones.',
    replyTracking: 'Enter your dispatch reference code (such as TRK-001) in the Tracking tab to check real-time shipment status.',
  },
};

export const ChatbotWidget: React.FC<ChatbotWidgetProps> = () => {
  const { language } = useLanguage();
  const t = CHAT_COPY[language];

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ sender: 'bot' | 'user'; text: string; time: string; isWelcome?: boolean }[]>([
    {
      sender: 'bot',
      text: t.welcome,
      time: t.justNow,
      isWelcome: true,
    },
  ]);
  const [inputText, setInputText] = useState('');

  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) => (m.isWelcome ? { ...m, text: t.welcome, time: t.justNow } : m))
    );
  }, [language]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg = {
      sender: 'user' as const,
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');

    setTimeout(() => {
      let reply = t.defaultReply;
      const lower = text.toLowerCase();

      if (lower.includes('cotitz') || lower.includes('cotiz') || lower.includes('quote') || lower.includes('preu') || lower.includes('precio') || lower.includes('price')) {
        reply = t.replyQuote;
      } else if (lower.includes('ruta') || lower.includes('route') || lower.includes('on') || lower.includes('cover')) {
        reply = t.replyRoutes;
      } else if (lower.includes('flota') || lower.includes('fleet') || lower.includes('elèctric') || lower.includes('eléctric') || lower.includes('electric') || lower.includes('cami')) {
        reply = t.replyFleet;
      } else if (lower.includes('seguir') || lower.includes('track') || lower.includes('paquet') || lower.includes('enví') || lower.includes('shipment')) {
        reply = t.replyTracking;
      }

      const botReply = {
        sender: 'bot' as const,
        text: reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botReply]);
    }, 600);
  };

  return (
    <>
      {/* Floating Strong Magenta Launcher Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="relative group p-4 rounded-full bg-[#D9027D] hover:bg-[#B80069] text-white shadow-2xl shadow-[#D9027D]/40 transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer animate-neon-pulse flex items-center justify-center"
          aria-label={t.openAria}
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <>
              <Bot className="w-6 h-6" />
              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white" />
            </>
          )}
        </button>
      </div>

      {/* Concierge Modal Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] sm:w-96 rounded-2xl border shadow-2xl overflow-hidden backdrop-blur-xl animate-in slide-in-from-bottom-5 duration-300 flex flex-col max-h-[540px] bg-[#E7FAEE] text-[#0F2942] border-[#9BE0B8]">
          {/* Header in Pastel Blue */}
          <div className="p-4 bg-[#CBE6FA] border-b border-[#8EC5EC] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#D9027D] flex items-center justify-center text-white">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2942]">
                  {t.title}
                </h4>
                <div className="flex items-center gap-1.5 text-[10px] text-[#15803D] font-mono font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{t.status}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-md bg-[#D9027D] text-white hover:bg-[#B80069] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="p-4 flex-1 overflow-y-auto space-y-3 text-xs max-h-72">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-[#CBE6FA] text-[#D9027D] border border-[#8EC5EC] flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`p-3 rounded-2xl max-w-[80%] leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-[#D9027D] text-white font-medium rounded-br-none shadow-sm'
                      : 'bg-[#CBE6FA] text-[#0F2942] border border-[#8EC5EC] rounded-bl-none'
                  }`}
                >
                  <p>{m.text}</p>
                  <span className="text-[9px] opacity-75 block mt-1 font-mono text-right">
                    {m.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick suggestions pills */}
          <div className="px-3 py-2 bg-[#CBE6FA]/60 border-t border-[#9BE0B8] flex gap-1.5 overflow-x-auto scrollbar-none">
            {t.quickPrompts.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => handleSend(q)}
                className="text-[10px] font-bold whitespace-nowrap px-2.5 py-1 rounded-full bg-[#E7FAEE] hover:bg-[#D9027D] text-[#D9027D] hover:text-white border border-[#D9027D]/40 transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-[#CBE6FA] border-t border-[#8EC5EC] flex items-center gap-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t.placeholder}
              className="flex-1 bg-white text-[#0F2942] placeholder-slate-400 text-xs px-3 py-2 rounded-lg border border-[#8EC5EC] focus:outline-none focus:ring-2 focus:ring-[#D9027D]"
            />
            <button
              type="submit"
              className="p-2 rounded-lg bg-[#D9027D] hover:bg-[#B80069] text-white font-bold transition-colors cursor-pointer"
              aria-label={t.sendAria}
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
