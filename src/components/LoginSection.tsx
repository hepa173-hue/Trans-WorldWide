import React, { useState, useRef, useEffect } from 'react';
import { Lock, User, AlertCircle, LogIn, Eye, EyeOff, RefreshCw, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { Language } from '../types';
import {
  SHEETDB_USERS_URL,
  USER_FIELD_COLUMNS,
  PASS_FIELD_COLUMNS,
  pickRowField,
  extractSafeProfile,
} from '../utils/trackingSync';

interface LoginSectionProps {
  onLoginSuccess: () => void;
}

const LOGIN_COPY: Record<
  Language,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    labelUser: string;
    phUser: string;
    labelPassword: string;
    phPassword: string;
    showPassAria: string;
    hidePassAria: string;
    submitBtn: string;
    loadingBtn: string;
    errorInvalid: string;
    errorConnection: string;
    footerNote: string;
  }
> = {
  ca: {
    eyebrow: 'Àrea Privada de Clients',
    title: 'Accés d’Usuaris',
    subtitle: 'Introdueix el teu usuari i contrasenya corporatius per accedir al teu perfil i gestionar els teus enviaments.',
    labelUser: 'Usuari',
    phUser: 'Escriu el teu usuari',
    labelPassword: 'Contrasenya',
    phPassword: 'Escriu la teva contrasenya',
    showPassAria: 'Mostrar contrasenya',
    hidePassAria: 'Amagar contrasenya',
    submitBtn: 'Entrar',
    loadingBtn: 'Verificant...',
    errorInvalid: 'Dades incorrectes',
    errorConnection: 'No s’ha pogut connectar amb el servidor d’usuaris. Torna-ho a provar.',
    footerNote: 'Connexió verificada amb la base d’usuaris de Trans Worldwide.',
  },
  es: {
    eyebrow: 'Área Privada de Clientes',
    title: 'Acceso de Usuarios',
    subtitle: 'Introduce tu usuario y contraseña corporativos para acceder a tu perfil y gestionar tus envíos.',
    labelUser: 'Usuario',
    phUser: 'Escribe tu usuario',
    labelPassword: 'Contraseña',
    phPassword: 'Escribe tu contraseña',
    showPassAria: 'Mostrar contraseña',
    hidePassAria: 'Ocultar contraseña',
    submitBtn: 'Entrar',
    loadingBtn: 'Verificando...',
    errorInvalid: 'Datos incorrectos',
    errorConnection: 'No se ha podido conectar con el servidor de usuarios. Inténtalo de nuevo.',
    footerNote: 'Conexión verificada con la base de usuarios de Trans Worldwide.',
  },
  en: {
    eyebrow: 'Client Portal',
    title: 'User Sign In',
    subtitle: 'Enter your corporate username and password to access your profile and manage your shipments.',
    labelUser: 'Username',
    phUser: 'Enter your username',
    labelPassword: 'Password',
    phPassword: 'Enter your password',
    showPassAria: 'Show password',
    hidePassAria: 'Hide password',
    submitBtn: 'Entrar',
    loadingBtn: 'Verifying...',
    errorInvalid: 'Incorrect credentials',
    errorConnection: 'Unable to reach the authentication service. Please try again.',
    footerNote: 'Verified connection to the Trans Worldwide user directory.',
  },
};

export const LoginSection: React.FC<LoginSectionProps> = ({ onLoginSuccess }) => {
  const { language } = useLanguage();
  const { loginUser } = useAuth();
  const t = LOGIN_COPY[language];

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const cleanUser = username.trim();
    const cleanPass = password;

    if (!cleanUser || !cleanPass.trim()) {
      setErrorMessage(t.errorInvalid);
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    setLoading(true);

    try {
      const response = await fetch(SHEETDB_USERS_URL, {
        method: 'GET',
        cache: 'no-store',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const rows = (await response.json()) as unknown;

      if (controller.signal.aborted) return;

      if (!Array.isArray(rows)) {
        setErrorMessage(t.errorInvalid);
        return;
      }

      const matchedRow = rows.find((item): item is Record<string, unknown> => {
        if (!item || typeof item !== 'object') return false;
        const record = item as Record<string, unknown>;
        const rowUser = pickRowField(record, USER_FIELD_COLUMNS);
        const rowPass = pickRowField(record, PASS_FIELD_COLUMNS);

        if (!rowUser || !rowPass) return false;

        const userMatches = rowUser.toLowerCase() === cleanUser.toLowerCase();
        const passMatches = rowPass === cleanPass || rowPass === cleanPass.trim();
        return userMatches && passMatches;
      });

      if (!matchedRow) {
        setErrorMessage(t.errorInvalid);
        return;
      }

      const safeProfile = extractSafeProfile(matchedRow, cleanUser);
      loginUser({
        ...safeProfile,
        company: safeProfile.company || 'Trans Worldwide',
      });

      setPassword('');
      onLoginSuccess();
    } catch (err) {
      if ((err as Error)?.name === 'AbortError' && abortControllerRef.current !== controller) {
        return;
      }
      setErrorMessage(t.errorConnection);
    } finally {
      clearTimeout(timeoutId);
      if (abortControllerRef.current === controller) {
        setLoading(false);
      }
    }
  };

  return (
    <section className="min-h-[78vh] bg-[#EFF6FC] text-[#0F2942] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9027D] mb-2">
            {t.eyebrow}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2942] mb-2">
            {t.title}
          </h1>
          <p className="text-sm text-[#2B4C6B] leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="bg-[#F8FBFF] rounded-2xl border border-[#C9DFF4] p-6 sm:p-8 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {errorMessage && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-red-50 border-2 border-red-400 text-red-700 flex items-center gap-2.5 text-sm font-bold animate-in fade-in duration-200"
              >
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="login-username"
                className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5"
              >
                {t.labelUser}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <User className="w-4 h-4 text-[#2B4C6B]" />
                </div>
                <input
                  id="login-username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={t.phUser}
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#C9DFF4] rounded-xl text-[#0F2942] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D9027D] focus:border-transparent transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5"
              >
                {t.labelPassword}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock className="w-4 h-4 text-[#2B4C6B]" />
                </div>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.phPassword}
                  className="w-full pl-10 pr-11 py-2.5 text-sm bg-white border border-[#C9DFF4] rounded-xl text-[#0F2942] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D9027D] focus:border-transparent transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#2B4C6B] hover:text-[#D9027D] transition-colors cursor-pointer"
                  aria-label={showPassword ? t.hidePassAria : t.showPassAria}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#D9027D] hover:bg-[#B80069] rounded-xl transition-all duration-200 shadow-lg shadow-[#D9027D]/25 active:scale-[0.98] cursor-pointer disabled:opacity-65"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>{t.loadingBtn}</span>
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4 text-white" />
                  <span>{t.submitBtn}</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#C9DFF4] flex items-center justify-center gap-2 text-[11px] text-[#0E4D92] font-semibold">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{t.footerNote}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
