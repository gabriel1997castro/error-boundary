import type { ReactNode } from "react";
import React from "react";

interface ErrorBoundaryProps {
  fallback: (error: Error) => ReactNode;
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, State> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    console.log(error);
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.log({
      error,
      errorInfo,
      // Warning: `captureOwnerStack` is not available in production.
      ownerStack: React.captureOwnerStack(),
    });
  }

  render() {
    if (this.state.hasError && this.state.error) {
      // You can render any custom fallback UI
      return this.props.fallback(this.state.error);
    }

    return this.props.children;
  }
}
