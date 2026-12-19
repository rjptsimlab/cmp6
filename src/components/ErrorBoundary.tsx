import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { Link } from 'react-router-dom';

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
    console.error('Application render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F7F4EE] px-6 text-center">
          <div className="max-w-md space-y-5">
            <h1 className="text-2xl font-medium text-[#252B3A]">
              Something interrupted this view.
            </h1>
            <p className="text-[15px] text-[#5D5C5A] leading-relaxed">
              Please return to the home page and try navigating again.
            </p>
            <Link
              to="/"
              onClick={() => this.setState({ hasError: false })}
              className="inline-flex items-center px-6 py-3 bg-[#252B3A] text-[#F7F4EE] text-sm font-medium rounded-[2px]"
            >
              Return Home
            </Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
