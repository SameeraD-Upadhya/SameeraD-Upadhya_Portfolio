import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#090B10] px-6 text-center text-[#F3F5F8]">
          <p className="font-mono text-xs uppercase tracking-widest text-[#EF505B]">
            Something went wrong
          </p>
          <h1 className="mt-3 font-display text-2xl font-bold">
            Unable to render this section
          </h1>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-lg bg-[#3B82F6] px-5 py-2.5 font-mono text-xs font-semibold text-[#F3F5F8]"
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
