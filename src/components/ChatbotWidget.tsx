import React, { useState, useEffect } from 'react';
import { X, Send, Headphones, MessageSquare } from 'lucide-react';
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
    openAria: "Obrir atenció al client de Trans Worldwide",
    sendAria: 'Enviar missatge',
    title: 'Atenció al Client',
    status: 'Consultes ràpides de transport',
    welcome: 'Bon dia! Som l’equip d’atenció de Trans Worldwide. En què et podem ajudar?',
    justNow: 'Ara mateix',
    placeholder: 'Escriu la teva consulta...',
    quickPrompts: [
      'Quines rutes feu?',
      'Com demanar cotització?',
      'Teniu flota elèctrica?',
      'Puc seguir un paquet?',
    ],
    defaultReply: 'Gràcies per contactar-nos! Pots omplir el formulari a la pestanya Contacte o demanar una cotització directa.',
    replyQuote: 'Pots utilitzar la calculadora de serveis a la pestanya Serveis o polsar "Demanar Cotització" per obtenir una estimació immediata.',
    replyRoutes: 'Operem rutes terrestres europees diàries des de Barcelona, línies marítimes FCL/LCL a Àsia i connexions aèries amb Amèrica.',
    replyFleet: 'La nostra flota inclou tractores Euro VI-E i elèctriques de llarg recorregut, furgonetes urbanes elèctriques i càrrega aèria xàrter.',
    replyTracking: 'Introdueix el codi d’expedició (per exemple, TRK-001) a la pestanya de Seguiment per consultar-ne l’estat actual.',
  },
  es: {
    openAria: 'Abrir atención al cliente de Trans Worldwide',
    sendAria: 'Enviar mensaje',
    title: 'Atención al Cliente',
    status: 'Consultas rápidas de transporte',
    welcome: '¡Buenos días! Somos el equipo de atención de Trans Worldwide. ¿En qué podemos ayudarte?',
    justNow: 'Ahora mismo',
    placeholder: 'Escribe tu consulta...',
    quickPrompts: [
      '¿Qué rutas operáis?',
      '¿Cómo pedir cotización?',
      '¿Tenéis flota eléctrica?',
      '¿Puedo seguir un envío?',
    ],
    defaultReply: '¡Gracias por escribirnos! Puedes enviar tu consulta en la pestaña Contacto o solicitar presupuesto directo.',
    replyQuote: 'Puedes utilizar la calculadora de servicios en la pestaña Servicios o pulsar "Solicitar Cotización" para obtener una estimación inmediata.',
    replyRoutes: 'Operamos rutas terrestres europeas diarias desde Barcelona, líneas marítimas FCL/LCL con Asia y enlaces aéreos con América.',
    replyFleet: 'Nuestra flota incluye tractoras Euro VI-E y eléctricas, furgonetas urbanas eléctricas para zonas ZBE y carga aérea.',
    replyTracking: 'Introduce el código de expedición (por ejemplo, TRK-001) en la pestaña de Seguimiento para consultar su estado actual.',
  },
  en: {
    openAria: 'Open Trans Worldwide client support',
    sendAria: 'Send message',
    title: 'Client Support Desk',
    status: 'Quick freight inquiries',
    welcome: 'Hello! Welcome to the Trans Worldwide support desk. How can we assist with your shipment?',
    justNow: 'Just now',
    placeholder: 'Type your question...',
    quickPrompts: [
      'What routes do you cover?',
      'How do I get a quote?',
      'Do you run electric vans?',
      'Can I track a shipment?',
    ],
    defaultReply: 'Thank you for reaching out! You can submit a detailed inquiry in the Contact tab or request a quote.',
    replyQuote: 'You can use our service rate calculator in the Services tab or click "Request Quote" for an instant estimate.',
    replyRoutes: 'We operate daily European road linehaul from Barcelona, ocean FCL/LCL sailings to Asia, and air corridors to the Americas.',
    replyFleet: 'Our fleet includes heavy long-haul tractors, electric city delivery vans for low-emission zones, and dedicated air freight capacity.',
    replyTracking: 'Enter your dispatch reference code (such as TRK-001) in the Tracking tab to check current shipment status.',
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
    }, 500);
  };

  return (
    <>
      {/* Floating Strong Magenta Launcher Button (no neon glow pulse) */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="relative group p-4 rounded-full bg-[#D9027D] hover:bg-[#B80069] text-white shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center"
          aria-label={t.openAria}
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        </button>
      </div>

      {/* Support Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] sm:w-96 rounded-2xl border shadow-2xl overflow-hidden animate-in slide-in-from-bottom-5 duration-300 flex flex-col max-h-[540px] bg-[#E7FAEE] text-[#0F2942] border-[#9BE0B8]">
          {/* Header in Pastel Blue */}
          <div className="p-4 bg-[#CBE6FA] border-b border-[#8EC5EC] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#D9027D] flex items-center justify-center text-white">
                <Headphones className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2942]">
                  {t.title}
                </h4>
                <div className="text-[11px] text-[#15803D] font-medium">
                  {t.status}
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
                    <Headphones className="w-3.5 h-3.5" />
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

          {/* Quick suggestions */}
          <div className="px-3 py-2 bg-[#CBE6FA]/60 border-t border-[#9BE0B8] flex gap-1.5 overflow-x-auto scrollbar-none">
            {t.quickPrompts.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => handleSend(q)}
                className="text-[10px] font-bold whitespace-nowrap px-2.5 py-1 rounded-md bg-[#E7FAEE] hover:bg-[#D9027D] text-[#D9027D] hover:text-white border border-[#D9027D]/40 transition-colors cursor-pointer"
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
