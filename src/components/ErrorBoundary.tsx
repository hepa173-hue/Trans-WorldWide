import React from 'react';
import { ShieldAlert, RefreshCw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  handleReload = () => {
    this.setState({ hasError: false });
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#CBE6FA] text-[#0F2942] flex items-center justify-center p-6 font-['IBM_Plex_Sans',system-ui,sans-serif]">
          <div className="max-w-md w-full bg-[#E7FAEE] border border-[#9BE0B8] rounded-2xl p-8 shadow-xl text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#CBE6FA] border border-[#8EC5EC] flex items-center justify-center text-[#D9027D]">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <h1 className="text-xl font-bold text-[#0F2942]">
              Trans Worldwide · Error inesperat
            </h1>
            <p className="text-sm text-[#2B4C6B] leading-relaxed">
              S’ha produït una incidència temporal en carregar la interfície. Pots recarregar la pàgina per continuar.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#D9027D] hover:bg-[#B80069] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-md cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Recarregar pàgina</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
