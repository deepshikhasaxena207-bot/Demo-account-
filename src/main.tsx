import { Component, StrictMode, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Tier 1 Google Maps Platform quota & auth failure listener (Demo Key defense)
function emitQuotaExceeded() {
  try {
    if (typeof CustomEvent === 'function') {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
  } catch {
    // Ignore on restricted WebViews
  }
}

try {
  (window as unknown as { gm_authFailure?: () => void }).gm_authFailure = emitQuotaExceeded;

  if (typeof console !== 'undefined' && typeof console.error === 'function') {
    const origError = console.error;
    console.error = (...args: unknown[]) => {
      try {
        origError.apply(console, args);
      } catch {
        // Ignore restricted console apply failures on older mobile browsers
      }
      const msg = args.map((a) => String(a)).join(' ');
      if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
        emitQuotaExceeded();
      }
    };
  }
} catch {
  // Never block initial render on restricted mobile WebViews
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    try {
      console.error('Application render error:', error, info);
    } catch {
      // ignore
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAFBFD] text-[#0B1F3A] px-6 text-center">
          <div className="max-w-md bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
            <h1 className="font-display text-3xl font-semibold mb-3">Aurelia Estates</h1>
            <p className="text-sm text-slate-600 mb-6">
              Something went wrong while displaying this page. Reload to try again, or
              contact us directly on{' '}
              <a href="tel:+919045967475" className="font-semibold underline text-[#0B1F3A]">
                9045967475
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-md bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132D52] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </StrictMode>
  );
}
