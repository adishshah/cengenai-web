import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-navy p-8 text-center">
          <div className="max-w-md">
            <p className="lbl mb-4">System notice</p>
            <h1 className="font-display text-2xl font-bold text-white">
              Something interrupted this experience.
            </h1>
            <p className="mt-3 text-sm text-slate-400">
              Please refresh the page. The issue has been contained to this
              view — the rest of the site is unaffected.
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
