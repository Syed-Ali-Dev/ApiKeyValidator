'use client';

import { useState } from 'react';
import { ValidationResult, Provider } from '@/types/apiValidation';

export default function ValidatorDashboard() {
  const [apiKey, setApiKey] = useState('');
  const [provider, setProvider] = useState<Provider>('openai');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ValidationResult | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleValidate = async () => {
    if (!apiKey.trim()) {
      setError('Please enter an API key');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/validation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          apiKey: apiKey.trim(),
          provider,
        }),
      });

      const data = await response.json();

      if (data.success && data.data) {
        setResult(data.data);
        setShowDetails(true);
      } else {
        setError(data.error?.message || 'Validation failed');
      }
    } catch (err: any) {
      setError('Network error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    if (!result) return;

    const exportData = {
      ...result,
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `api-validation-${provider}-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'valid':
        return 'text-green-400';
      case 'invalid':
        return 'text-red-400';
      case 'rate_limited':
        return 'text-yellow-400';
      case 'expired':
        return 'text-orange-400';
      case 'organization_restricted':
        return 'text-purple-400';
      default:
        return 'text-gray-400';
    }
  };

  const getStatusBadge = (status: string) => {
    const baseClasses = 'px-3 py-1 rounded-full text-sm font-semibold';
    switch (status) {
      case 'valid':
        return `${baseClasses} bg-teal-500/20 text-teal-400 border border-teal-500/30`;
      case 'invalid':
        return `${baseClasses} bg-red-500/20 text-red-400 border border-red-500/30`;
      case 'rate_limited':
        return `${baseClasses} bg-amber-500/20 text-amber-400 border border-amber-500/30`;
      case 'expired':
        return `${baseClasses} bg-orange-500/20 text-orange-400 border border-orange-500/30`;
      case 'organization_restricted':
        return `${baseClasses} bg-purple-500/20 text-purple-400 border border-purple-500/30`;
      default:
        return `${baseClasses} bg-gray-500/20 text-gray-400 border border-gray-500/30`;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-800 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-orange-500 bg-clip-text text-transparent">
            MAF API Key Validator
          </h1>
          <p className="text-gray-300 text-lg">
            Professional validation tool for OpenAI and Anthropic API keys
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-teal-500/30 p-8 mb-8">
          {/* Provider Selection */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-200 mb-3">
              Select Provider
            </label>
            <div className="flex gap-4">
              <button
                onClick={() => setProvider('openai')}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                  provider === 'openai'
                    ? 'bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700'
                    : 'bg-slate-700/50 text-gray-400 hover:bg-slate-700'
                }`}
              >
                OpenAI
              </button>
              <button
                onClick={() => setProvider('anthropic')}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                  provider === 'anthropic'
                    ? 'bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700'
                    : 'bg-slate-700/50 text-gray-400 hover:bg-slate-700'
                }`}
              >
                Anthropic
              </button>
            </div>
          </div>

          {/* API Key Input */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-200 mb-3">
              API Key
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={`Enter your ${provider === 'openai' ? 'OpenAI' : 'Anthropic'} API key`}
              className="w-full px-4 py-3 bg-slate-900/50 border border-teal-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent font-mono text-sm"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !loading) {
                  handleValidate();
                }
              }}
            />
            <p className="text-xs text-gray-500 mt-2">
              Your API key is never stored and only used for validation
            </p>
          </div>

          {/* Validate Button */}
          <button
            onClick={handleValidate}
            disabled={loading || !apiKey.trim()}
            className="w-full py-4 px-6 bg-gradient-to-r from-teal-600 to-orange-600 hover:from-teal-700 hover:to-orange-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold rounded-lg transition-all shadow-lg hover:shadow-xl disabled:shadow-none"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Validating...
              </span>
            ) : (
              'Validate API Key'
            )}
          </button>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-8">
            <div className="flex items-start gap-3">
              <svg
                className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <h3 className="font-semibold text-red-400 mb-1">Validation Error</h3>
                <p className="text-red-300 text-sm">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Results Display */}
        {showDetails && result && (
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-teal-500/30 p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-teal-400">Validation Results</h2>
              <button
                onClick={handleExport}
                className="px-4 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 rounded-lg text-sm font-semibold transition-all flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                Export JSON
              </button>
            </div>

            {/* Status Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-slate-900/50 rounded-lg p-4 border border-teal-500/30">
                <p className="text-gray-400 text-sm mb-1">Status</p>
                <div className="flex items-center gap-2">
                  <span className={getStatusBadge(result.status)}>
                    {result.status.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-teal-500/30">
                <p className="text-gray-400 text-sm mb-1">Provider</p>
                <p className="text-xl font-bold capitalize text-teal-400">{result.provider}</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-teal-500/30">
                <p className="text-gray-400 text-sm mb-1">Latency</p>
                <p className="text-xl font-bold text-orange-400">{result.latency}ms</p>
              </div>
            </div>

            {/* Message */}
            <div className="bg-slate-900/50 rounded-lg p-4 border border-teal-500/30 mb-6">
              <p className="text-gray-400 text-sm mb-1">Message</p>
              <p className={`text-lg font-semibold ${getStatusColor(result.status)}`}>
                {result.message}
              </p>
            </div>

            {/* Details */}
            {result.details && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold mb-4 text-teal-400">Detailed Information</h3>

                {/* Billing Status */}
                {result.details.billingEnabled !== undefined && (
                  <div className="bg-slate-900/50 rounded-lg p-4 border border-teal-500/30">
                    <p className="text-gray-300 text-sm mb-2">Billing Status</p>
                    <div className="flex items-center gap-2">
                      {result.details.billingEnabled ? (
                        <>
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="text-green-400 font-semibold">Enabled</span>
                        </>
                      ) : (
                        <>
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <span className="text-red-400 font-semibold">Not Enabled</span>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* Rate Limit Info */}
                {result.details.rateLimitInfo && (
                  <div className="bg-slate-900/50 rounded-lg p-4 border border-teal-500/30">
                    <p className="text-gray-300 text-sm mb-3">Rate Limit Information</p>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Limit</p>
                        <p className="text-lg font-bold text-teal-400">{result.details.rateLimitInfo.limit}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Remaining</p>
                        <p className="text-lg font-bold text-orange-400">{result.details.rateLimitInfo.remaining}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Reset</p>
                        <p className="text-sm font-mono text-gray-400">{result.details.rateLimitInfo.resetTime}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Organization */}
                {result.details.organization && (
                  <div className="bg-slate-900/50 rounded-lg p-4 border border-teal-500/30">
                    <p className="text-gray-300 text-sm mb-2">Organization</p>
                    <p className="text-lg font-semibold text-teal-400">{result.details.organization}</p>
                  </div>
                )}

                {/* Available Models */}
                {result.details.models && result.details.models.length > 0 && (
                  <div className="bg-slate-900/50 rounded-lg p-4 border border-teal-500/30">
                    <p className="text-gray-300 text-sm mb-3">Available Models</p>
                    <div className="flex flex-wrap gap-2">
                      {result.details.models.map((model, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-teal-400 rounded-full text-xs font-mono border border-teal-500/30"
                        >
                          {model}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Timestamp */}
            <div className="mt-6 pt-6 border-t border-teal-500/30">
              <p className="text-xs text-gray-500">
                Validated at: {new Date(result.timestamp).toLocaleString()}
              </p>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500 text-sm">
          <p>Secure • Fast • Professional API Key Validation</p>
          <p className="mt-3">
            Made by{' '}
            <a
              href="https://syedaliportfolio.carrd.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-400 hover:text-teal-300 transition-colors font-semibold underline"
            >
              MAF
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}