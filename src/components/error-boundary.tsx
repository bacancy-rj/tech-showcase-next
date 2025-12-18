'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader } from './ui/card';

/**
 * Error Boundary Component
 * Required interview knowledge - class component for error handling
 * 
 * React Error Boundaries catch JavaScript errors anywhere in child component tree,
 * log those errors, and display a fallback UI instead of crashing.
 * 
 * Note: Error boundaries do NOT catch errors for:
 * - Event handlers (use try-catch instead)
 * - Asynchronous code (setTimeout, requestAnimationFrame)
 * - Server-side rendering
 * - Errors thrown in the error boundary itself
 * 
 * @example
 * <ErrorBoundary fallback={<ErrorFallback />}>
 *   <MyComponent />
 * </ErrorBoundary>
 */

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (_error: Error, _errorInfo: ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  /**
   * Update state so the next render will show the fallback UI
   * Called during the "render" phase, so side effects are not permitted
   */
  static getDerivedStateFromError(_error: Error): Partial<State> {
    return { hasError: true, error: _error };
  }

  /**
   * Log error information
   * Called during the "commit" phase, so side effects are permitted
   */
  componentDidCatch(_error: Error, _errorInfo: ErrorInfo): void {
    // Log error to error reporting service (Sentry, LogRocket, etc.)
    console.error('Error caught by boundary:', _error, _errorInfo);

    this.setState({
      error: _error,
      errorInfo: _errorInfo,
    });

    // Call optional error callback
    this.props.onError?.(_error, _errorInfo);
  }

  /**
   * Reset error boundary state
   */
  resetErrorBoundary = (): void => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      // Custom fallback UI
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default fallback UI
      return (
        <Card className='max-w-2xl mx-auto mt-8'>
          <CardHeader>
            <h2 className='text-2xl font-bold text-red-600'>Something went wrong</h2>
          </CardHeader>
          <CardContent className='space-y-4'>
            <p className='text-muted-foreground'>
              We're sorry for the inconvenience. An error occurred while rendering this component.
            </p>

            {process.env.NODE_ENV === 'development' && this.state.error && (
              <div className='bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4'>
                <h3 className='font-semibold text-red-800 dark:text-red-200 mb-2'>
                  Error Details (Development Only):
                </h3>
                <pre className='text-xs overflow-auto max-h-64 text-red-700 dark:text-red-300'>
                  {this.state.error.toString()}
                </pre>
                {this.state.errorInfo && (
                  <pre className='text-xs overflow-auto max-h-64 mt-2 text-red-700 dark:text-red-300'>
                    {this.state.errorInfo.componentStack}
                  </pre>
                )}
              </div>
            )}

            <Button onClick={this.resetErrorBoundary} variant='default'>
              Try Again
            </Button>
          </CardContent>
        </Card>
      );
    }

    return this.props.children;
  }
}

/**
 * Hook-based error boundary wrapper (for convenience)
 * Note: You still need the class component above for actual error catching
 */
export function useErrorBoundary() {
  const [error, setError] = React.useState<Error | null>(null);

  React.useEffect(() => {
    if (error) {
      throw error;
    }
  }, [error]);

  return { setError };
}
