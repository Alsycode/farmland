import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("❌ App Error:", error, info);
    // later: send to Sentry / LogRocket
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-emerald-50">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-emerald-900">
            Something went wrong
          </h1>
          <p className="mt-2 text-emerald-700">
            Please refresh the page or try again later.
          </p>
        </div>
      </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
