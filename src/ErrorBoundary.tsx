import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);

    const msg = error?.message || '';
    const isChunkLoadError =
      msg.includes('Failed to fetch dynamically imported module') ||
      msg.includes('Importing a module script failed') ||
      msg.includes('Loading chunk');

    if (isChunkLoadError && typeof window !== 'undefined') {
      const reloadKey = 'sonamu_chunk_reload_attempted';
      if (!sessionStorage.getItem(reloadKey)) {
        sessionStorage.setItem(reloadKey, 'true');
        window.location.reload();
      }
    }
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 text-zinc-900 px-6 text-center">
          <p className="text-xs font-mont font-semibold tracking-widest text-zinc-400 mb-3">
            SONAMU DESIGN
          </p>
          <h1 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-2">
            화면을 불러오는 중 문제가 발생했습니다.
          </h1>
          <p className="text-sm text-zinc-500 mb-8 max-w-sm">
            잠시 후 새로고침하거나 홈으로 이동해 주세요.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 bg-zinc-900 text-white rounded-lg text-sm font-semibold hover:bg-zinc-800 transition-colors"
            >
              새로고침
            </button>
            <a
              href="/"
              className="px-6 py-2.5 border border-zinc-300 bg-white text-zinc-800 rounded-lg text-sm font-semibold hover:border-zinc-900 transition-colors"
            >
              홈으로 이동
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
