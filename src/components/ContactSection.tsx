import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';
import { SafeImage } from './SafeImage';

const CONTACT_COPY: Record<
  Language,
  {
    eyebrow1: string;
    eyebrow2: string;
    title: string;
    intro: string;
    hqTag: string;
    hqLoc: string;
    opsTag: string;
    opsLoc: string;
    addressLabel: string;
    addressLine2: string;
    phoneLabel: string;
    phoneSub: string;
    emailLabel: string;
    emailSub: string;
    hoursLabel: string;
    hoursMain: string;
    hoursSub: string;
    nifLabel: string;
    successTitle: string;
    successBody1: string;
    successBody2: string;
    successBody3: string;
    successBody4: string;
    ticketLabel: string;
    selectedServiceLabel: string;
    statusLabel: string;
    statusValue: string;
    anotherBtn: string;
    formTitle: string;
    formSub: string;
    channelActive: string;
    errRequired: string;
    errEmail: string;
    errConsent: string;
    errServer: string;
    errNetwork: string;
    labelName: string;
    phName: string;
    labelCompany: string;
    phCompany: string;
    labelEmail: string;
    labelService: string;
    services: string[];
    labelMessage: string;
    phMessage: string;
    consentText: string;
    sending: string;
    submitBtn: string;
  }
> = {
  ca: {
    eyebrow1: 'Centre Operatiu Global',
    eyebrow2: 'Contacte Directe',
    title: 'Parlem sobre la teva operativa logística',
    intro: 'El nostre equip de planificació de rutes i atenció comercial respon en menys de 2 hores laborables a qualsevol sol·licitud d’empresa.',
    hqTag: 'Seu Central',
    hqLoc: 'Edifici Nexus B · Zona Franca Barcelona',
    opsTag: 'Centre de Despatx',
    opsLoc: 'Coordinació de trànsits i duanes',
    addressLabel: 'Adreça Central',
    addressLine2: 'Edifici Nexus B, 08039 Barcelona (Zona Franca)',
    phoneLabel: 'Atenció Telefònica',
    phoneSub: 'Línia directa d’operacions i despatx urgent',
    emailLabel: 'Correu Corporatiu',
    emailSub: 'Atenció a clients B2B i cotitzacions',
    hoursLabel: 'Horari Operatiu',
    hoursMain: 'Dilluns a Divendres, 08:00 – 19:30 CET',
    hoursSub: 'Suport de seguiment d’expedients 24/7',
    nifLabel: 'Trans Worldwide S.A. · NIF Fictici: A-08992144',
    successTitle: 'Consulta Tramesa Correctament',
    successBody1: 'Gràcies,',
    successBody2: 'La teva sol·licitud per a',
    successBody3: 's’ha enviat a la nostra bústia operativa mitjançant Formspree. Ens posarem en contacte al correu',
    successBody4: 'en menys de 2 hores laborables.',
    ticketLabel: 'Identificador',
    selectedServiceLabel: 'Servei seleccionat:',
    statusLabel: 'Estat d’enviament:',
    statusValue: 'Rebut al servidor',
    anotherBtn: 'Enviar una altra consulta',
    formTitle: 'Sol·licitud de Consulta Operativa',
    formSub: "Enviament directe al departament d'operacions (Formspree connectat).",
    channelActive: 'Formspree Connectat',
    errRequired: 'Si us plau, omple tots els camps obligatoris del formulari.',
    errEmail: 'Si us plau, introdueix una adreça de correu electrònic corporativa vàlida.',
    errConsent: 'Cal acceptar la política de tractament de dades per a tràmits operatius.',
    errServer: 'No s’ha pogut enviar el formulari a través de Formspree. Torna-ho a provar en uns instants.',
    errNetwork: 'Error de connexió a la xarxa en transmetre el formulari.',
    labelName: 'Nom i Cognoms *',
    phName: 'Ex: Marta Font',
    labelCompany: 'Empresa / Organització *',
    phCompany: 'Ex: PharmaTech Global',
    labelEmail: 'Correu Electrònic Corporatiu *',
    labelService: 'Àmbit d’Interès Operatiu',
    services: [
      'Transport Internacional',
      'Distribució Nacional',
      'Distribució Urbana',
      'Gestió de Cadena de Fred',
      'Despatx de Duanes OEA',
    ],
    labelMessage: 'Consulta Operativa / Detalls de Càrrega *',
    phMessage: "Indica el volum aproximat, freqüència d'enviaments, requeriments tèrmics o rutes requerides...",
    consentText: 'Accepto el tractament de dades amb finalitat de gestió operativa i enviament de la proposta de serveis de Trans Worldwide.',
    sending: 'Enviant a Formspree...',
    submitBtn: 'Enviar Consulta Operativa',
  },
  es: {
    eyebrow1: 'Centro Operativo Global',
    eyebrow2: 'Contacto Directo',
    title: 'Hablemos sobre tu operativa logística',
    intro: 'Nuestro equipo de planificación de rutas y atención comercial responde en menos de 2 horas laborables a cualquier solicitud empresarial.',
    hqTag: 'Sede Central',
    hqLoc: 'Edificio Nexus B · Zona Franca Barcelona',
    opsTag: 'Centro de Despacho',
    opsLoc: 'Coordinación de tránsitos y aduanas',
    addressLabel: 'Dirección Central',
    addressLine2: 'Edificio Nexus B, 08039 Barcelona (Zona Franca)',
    phoneLabel: 'Atención Telefónica',
    phoneSub: 'Línea directa de operaciones y despacho urgente',
    emailLabel: 'Correo Corporativo',
    emailSub: 'Atención a clientes B2B y cotizaciones',
    hoursLabel: 'Horario Operativo',
    hoursMain: 'Lunes a Viernes, 08:00 – 19:30 CET',
    hoursSub: 'Soporte de seguimiento de expedientes 24/7',
    nifLabel: 'Trans Worldwide S.A. · NIF Ficticio: A-08992144',
    successTitle: 'Consulta Enviada Correctamente',
    successBody1: 'Gracias,',
    successBody2: 'Tu solicitud para',
    successBody3: 'se ha enviado a nuestro buzón operativo mediante Formspree. Contactaremos contigo al correo',
    successBody4: 'en menos de 2 horas laborables.',
    ticketLabel: 'Identificador',
    selectedServiceLabel: 'Servicio seleccionado:',
    statusLabel: 'Estado de envío:',
    statusValue: 'Recibido en servidor',
    anotherBtn: 'Enviar otra consulta',
    formTitle: 'Solicitud de Consulta Operativa',
    formSub: 'Envío directo al departamento de operaciones (Formspree conectado).',
    channelActive: 'Formspree Conectado',
    errRequired: 'Por favor, completa todos los campos obligatorios del formulario.',
    errEmail: 'Por favor, introduce una dirección de correo electrónico corporativa válida.',
    errConsent: 'Es necesario aceptar la política de tratamiento de datos para trámites operativos.',
    errServer: 'No se ha podido enviar el formulario a través de Formspree. Inténtalo de nuevo en unos instantes.',
    errNetwork: 'Error de conexión de red al transmitir el formulario.',
    labelName: 'Nombre y Apellidos *',
    phName: 'Ej: Marta Font',
    labelCompany: 'Empresa / Organización *',
    phCompany: 'Ej: PharmaTech Global',
    labelEmail: 'Correo Electrónico Corporativo *',
    labelService: 'Ámbito de Interés Operativo',
    services: [
      'Transporte Internacional',
      'Distribución Nacional',
      'Distribución Urbana',
      'Gestión de Cadena de Frío',
      'Despacho de Aduanas OEA',
    ],
    labelMessage: 'Consulta Operativa / Detalles de Carga *',
    phMessage: 'Indica volumen aproximado, frecuencia de envíos, requerimientos térmicos o rutas solicitadas...',
    consentText: 'Acepto el tratamiento de datos para gestión operativa y envío de la propuesta de servicios de Trans Worldwide.',
    sending: 'Enviando a Formspree...',
    submitBtn: 'Enviar Consulta Operativa',
  },
  en: {
    eyebrow1: 'Global Operations Center',
    eyebrow2: 'Direct Contact',
    title: 'Discuss your logistics operations',
    intro: 'Our route planning and corporate account team responds within 2 business hours to all operational inquiries.',
    hqTag: 'Headquarters',
    hqLoc: 'Nexus B Building · Zona Franca Barcelona',
    opsTag: 'Dispatch Floor',
    opsLoc: 'Freight coordination & customs desk',
    addressLabel: 'Corporate Address',
    addressLine2: 'Nexus B Building, 08039 Barcelona (Zona Franca)',
    phoneLabel: 'Operations Desk',
    phoneSub: 'Direct operations & priority dispatch line',
    emailLabel: 'Corporate Email',
    emailSub: 'B2B client desk & freight quotes',
    hoursLabel: 'Operating Hours',
    hoursMain: 'Monday to Friday, 08:00 – 19:30 CET',
    hoursSub: '24/7 active consignment support desk',
    nifLabel: 'Trans Worldwide S.A. · Fictional Tax ID: A-08992144',
    successTitle: 'Inquiry Sent Successfully',
    successBody1: 'Thank you,',
    successBody2: 'Your inquiry for',
    successBody3: 'has been transmitted to our operations desk via Formspree. Our team will reach out to',
    successBody4: 'within 2 business hours.',
    ticketLabel: 'Reference ID',
    selectedServiceLabel: 'Selected service:',
    statusLabel: 'Transmission status:',
    statusValue: 'Received on server',
    anotherBtn: 'Send another inquiry',
    formTitle: 'Operational Inquiry Request',
    formSub: 'Direct submission to our operations desk (Formspree connected).',
    channelActive: 'Formspree Connected',
    errRequired: 'Please complete all required form fields.',
    errEmail: 'Please enter a valid corporate email address.',
    errConsent: 'You must accept data processing terms to submit an operational request.',
    errServer: 'Unable to submit via Formspree right now. Please try again shortly.',
    errNetwork: 'Network connection error while submitting the form.',
    labelName: 'Full Name *',
    phName: 'e.g. Marta Font',
    labelCompany: 'Company / Organization *',
    phCompany: 'e.g. PharmaTech Global',
    labelEmail: 'Corporate Email *',
    labelService: 'Operational Area of Interest',
    services: [
      'International Freight',
      'National Distribution',
      'Urban Distribution',
      'Cold-Chain Management',
      'AEO Customs Clearance',
    ],
    labelMessage: 'Operational Inquiry / Cargo Details *',
    phMessage: 'Specify approximate volume, shipment frequency, thermal requirements, or target corridors...',
    consentText: 'I consent to data processing for operational coordination and receiving a service proposal from Trans Worldwide.',
    sending: 'Sending via Formspree...',
    submitBtn: 'Submit Operational Inquiry',
  },
};

export const ContactSection: React.FC = () => {
  const { language } = useLanguage();
  const t = CONTACT_COPY[language];

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    serviceType: t.services[0],
    message: '',
    consent: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!submitted) {
      setFormData((prev) => ({ ...prev, serviceType: t.services[0] }));
    }
  }, [language]);

  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mljbrgyb';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.company.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage(t.errRequired);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setErrorMessage(t.errEmail);
      return;
    }

    if (!formData.consent) {
      setErrorMessage(t.errConsent);
      return;
    }

    setLoading(true);
    const generatedId = `TW-OP-${Math.floor(10000 + Math.random() * 90000)}`;

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nom: formData.name,
          empresa: formData.company,
          email: formData.email,
          _replyto: formData.email,
          servei: formData.serviceType,
          consulta: formData.message,
          expedient: generatedId,
          idioma: language,
          _subject: `[Trans Worldwide] Nova consulta operativa: ${formData.company} (${formData.name}) - ${generatedId}`,
        }),
      });

      if (response.ok) {
        setTicketId(generatedId);
        setSubmitted(true);
      } else {
        const errorData = await response.json().catch(() => null);
        if (errorData && errorData.errors && errorData.errors.length > 0) {
          const detail = errorData.errors.map((err: { message: string }) => err.message).join(', ');
          setErrorMessage(`${t.errServer} (${detail})`);
        } else {
          setErrorMessage(t.errServer);
        }
      }
    } catch {
      setErrorMessage(t.errNetwork);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrorMessage('');
    setFormData({
      name: '',
      company: '',
      email: '',
      serviceType: t.services[0],
      message: '',
      consent: false,
    });
  };

  return (
    <section id="contacte" className="py-24 bg-[#CBE6FA] text-[#0F2942] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: HQ & Dispatch Photos + Contact Info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#D9027D] uppercase mb-3">
                <span>{t.eyebrow1}</span>
                <span aria-hidden="true">·</span>
                <span>{t.eyebrow2}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2942] mb-6">
                {t.title}
              </h2>
              <p className="text-[#2B4C6B] leading-relaxed mb-8">
                {t.intro}
              </p>

              {/* Office Photos Grid + Info Cards in Very Light Green */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative rounded-xl overflow-hidden border border-[#9BE0B8] shadow-sm bg-[#0F2942] group">
                    <div className="aspect-[4/3] relative overflow-hidden">
                      <SafeImage
                        src="/assets/images/headquarters_clean.jpg"
                        alt={t.hqLoc}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/90 via-transparent to-transparent" />
                      <div className="absolute bottom-2.5 left-3 right-3 text-white">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[#E7FAEE]">{t.hqTag}</div>
                        <p className="text-xs font-semibold text-white leading-snug">{t.hqLoc}</p>
                      </div>
                    </div>
                  </div>

                  <div className="relative rounded-xl overflow-hidden border border-[#9BE0B8] shadow-sm bg-[#0F2942] group">
                    <div className="aspect-[4/3] relative overflow-hidden">
                      <SafeImage
                        src="/assets/images/ops_center_real.jpg"
                        alt={t.opsLoc}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/90 via-transparent to-transparent" />
                      <div className="absolute bottom-2.5 left-3 right-3 text-white">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[#E7FAEE]">{t.opsTag}</div>
                        <p className="text-xs font-semibold text-white leading-snug">{t.opsLoc}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#E7FAEE] border border-[#9BE0B8] shadow-sm">
                  <div className="p-2.5 rounded-lg bg-[#CBE6FA] text-[#D9027D] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#2B4C6B]">{t.addressLabel}</h3>
                    <p className="text-sm font-bold text-[#0F2942] mt-0.5">
                      Passeig de la Innovació Logística, 42
                    </p>
                    <p className="text-xs text-[#2B4C6B]">{t.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#E7FAEE] border border-[#9BE0B8] shadow-sm">
                  <div className="p-2.5 rounded-lg bg-[#CBE6FA] text-[#D9027D] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#2B4C6B]">{t.phoneLabel}</h3>
                    <p className="text-sm font-bold text-[#0F2942] mt-0.5 font-mono">
                      +34 930 845 200 / +34 902 440 220
                    </p>
                    <p className="text-xs text-[#2B4C6B]">{t.phoneSub}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#E7FAEE] border border-[#9BE0B8] shadow-sm">
                  <div className="p-2.5 rounded-lg bg-[#CBE6FA] text-[#D9027D] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#2B4C6B]">{t.emailLabel}</h3>
                    <p className="text-sm font-bold text-[#0F2942] mt-0.5 font-mono">
                      contacte@transworldwide-logistics.com
                    </p>
                    <p className="text-xs text-[#2B4C6B]">{t.emailSub}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#E7FAEE] border border-[#9BE0B8] shadow-sm">
                  <div className="p-2.5 rounded-lg bg-[#CBE6FA] text-[#D9027D] shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#2B4C6B]">{t.hoursLabel}</h3>
                    <p className="text-sm font-bold text-[#0F2942] mt-0.5">
                      {t.hoursMain}
                    </p>
                    <p className="text-xs text-[#2B4C6B]">{t.hoursSub}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#8EC5EC] text-xs text-[#2B4C6B]">
              <span className="font-bold text-[#0F2942]">{t.nifLabel}</span>
            </div>
          </div>

          {/* Right Column: Contact Form in Very Light Green */}
          <div className="lg:col-span-7">
            <div className="bg-[#E7FAEE] rounded-2xl p-8 sm:p-10 border border-[#9BE0B8] shadow-xl">
              {submitted ? (
                <div className="py-12 text-center space-y-5 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-[#DCF7E6] border border-[#9BE0B8] text-[#15803D] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0F2942]">
                    {t.successTitle}
                  </h3>
                  <p className="text-[#2B4C6B] max-w-md mx-auto text-sm leading-relaxed">
                    {t.successBody1} <strong className="text-[#0F2942]">{formData.name}</strong>. {t.successBody2}{' '}
                    <strong className="text-[#0F2942]">{formData.company}</strong> {t.successBody3}{' '}
                    <strong className="text-[#0F2942]">{formData.email}</strong> {t.successBody4}
                  </p>

                  <div className="p-4 bg-[#CBE6FA] border border-[#8EC5EC] rounded-lg max-w-sm mx-auto text-left space-y-2">
                    <div className="flex items-center justify-between pb-2 border-b border-[#8EC5EC]">
                      <span className="text-[11px] text-[#2B4C6B] uppercase tracking-wider font-bold">{t.ticketLabel}</span>
                      <span className="text-sm font-mono font-bold text-[#0F2942]">{ticketId}</span>
                    </div>
                    <div className="text-xs text-[#2B4C6B] space-y-1">
                      <div className="flex justify-between">
                        <span>{t.selectedServiceLabel}</span>
                        <span className="font-bold text-[#0F2942]">{formData.serviceType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{t.statusLabel}</span>
                        <span className="font-bold text-[#15803D]">{t.statusValue}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleReset}
                    className="mt-6 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-md transition-colors cursor-pointer shadow-md"
                  >
                    {t.anotherBtn}
                  </button>
                </div>
              ) : (
                <form
                  action={FORMSPREE_ENDPOINT}
                  method="POST"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

                  <div className="border-b border-[#9BE0B8] pb-4 mb-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-bold text-[#0F2942]">
                        {t.formTitle}
                      </h3>
                      <p className="text-xs text-[#2B4C6B] mt-0.5">
                        {t.formSub}
                      </p>
                    </div>
                    <span className="text-[11px] font-mono font-semibold text-[#15803D]">
                      {t.channelActive}
                    </span>
                  </div>

                  {errorMessage && (
                    <div className="p-3 bg-rose-50 border border-rose-300 text-rose-800 text-xs rounded-md font-medium">
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5">
                        {t.labelName}
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={t.phName}
                        className="w-full px-4 py-2.5 text-sm bg-white border border-[#9BE0B8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D9027D] text-[#0F2942] transition-colors"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5">
                        {t.labelCompany}
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder={t.phCompany}
                        className="w-full px-4 py-2.5 text-sm bg-white border border-[#9BE0B8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D9027D] text-[#0F2942] transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5">
                        {t.labelEmail}
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="marta.font@empresa.com"
                        className="w-full px-4 py-2.5 text-sm bg-white border border-[#9BE0B8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D9027D] text-[#0F2942] transition-colors"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5">
                        {t.labelService}
                      </label>
                      <select
                        name="serviceType"
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className="w-full px-4 py-2.5 text-sm bg-white border border-[#9BE0B8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D9027D] text-[#0F2942] transition-colors"
                      >
                        {t.services.map((srv) => (
                          <option key={srv} value={srv}>
                            {srv}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5">
                      {t.labelMessage}
                    </label>
                    <textarea
                      rows={4}
                      name="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={t.phMessage}
                      className="w-full px-4 py-2.5 text-sm bg-white border border-[#9BE0B8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D9027D] text-[#0F2942] transition-colors"
                      required
                    />
                  </div>

                  <div className="flex items-start gap-3 pt-2">
                    <input
                      type="checkbox"
                      id="consent"
                      name="consent"
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-1 w-4 h-4 rounded border-[#9BE0B8] text-[#D9027D] focus:ring-[#D9027D] accent-[#D9027D]"
                      required
                    />
                    <label htmlFor="consent" className="text-xs text-[#2B4C6B] leading-normal">
                      {t.consentText}
                    </label>
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full group inline-flex items-center justify-center gap-3 px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-lg transition-colors duration-200 shadow-lg shadow-[#D9027D]/25 active:scale-[0.99] cursor-pointer disabled:opacity-75"
                    >
                      {loading ? (
                        <span>{t.sending}</span>
                      ) : (
                        <>
                          <span>{t.submitBtn}</span>
                          <Send className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
