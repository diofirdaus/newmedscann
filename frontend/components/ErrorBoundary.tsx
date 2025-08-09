import React, { Component, ErrorInfo, ReactNode } from "react";

import { AlertTriangle, RefreshCw } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 flex items-center justify-center p-4">
          <Card className="p-8 max-w-md w-full text-center shadow-lg border-0">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Oops! Terjadi Kesalahan
            </h2>
            <p className="text-gray-600 mb-6">
              Aplikasi mengalami kesalahan yang tidak terduga. Silakan muat ulang halaman atau hubungi support jika masalah berlanjut.
            </p>
            <Button
              onClick={this.handleReload}
              className="bg-gradient-to-r from-[#5CA556] to-[#3A90C3] hover:from-[#4a8f47] hover:to-[#2d7ba8] text-white"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Muat Ulang
            </Button>
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details className="mt-4 text-left">
                <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700">
                  Detail Error (Development)
                </summary>
                <pre className="mt-2 text-xs bg-gray-100 p-2 rounded overflow-auto">
                  {this.state.error.stack}
                </pre>
              </details>
            )}
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}
