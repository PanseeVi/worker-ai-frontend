'use client';

import { useState } from 'react';
import { ConfigSelector } from '@/components/ConfigSelector';
import { WorkerInputForm } from '@/components/WorkerInputForm';
import { OutputDisplay } from '@/components/OutputDisplay';
import { runConfigWorker, WorkerResult } from '@/lib/api';

export default function Home() {
  const [selectedConfig, setSelectedConfig] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<WorkerResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSelectConfig = (configName: string) => {
    setSelectedConfig(configName);
    setResult(null);
    setError(null);
  };

  const handleSubmitWorker = async (formData: Record<string, string>) => {
    if (!selectedConfig) {
      setError('Please select a worker configuration');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await runConfigWorker(selectedConfig, formData);
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to run worker');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Worker AI System
          </h1>
          <p className="text-gray-600">
            Run content generation workers with AI-powered automation
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Config & Input */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <ConfigSelector
                onSelect={handleSelectConfig}
                loading={loading}
              />
            </div>

            {selectedConfig && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <WorkerInputForm
                  onSubmit={handleSubmitWorker}
                  loading={loading}
                  selectedConfig={selectedConfig}
                />
              </div>
            )}

            {selectedConfig && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-900">
                <strong>Selected:</strong> {selectedConfig}
              </div>
            )}
          </div>

          {/* Right Panel - Output */}
          <div className="lg:col-span-2">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                {error}
              </div>
            )}

            <div className="bg-white rounded-lg shadow-lg p-6">
              <OutputDisplay result={result} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>
            Worker AI System • Connected to backend at{' '}
            <code className="bg-gray-100 px-2 py-1 rounded">
              {process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}
            </code>
          </p>
        </div>
      </div>
    </main>
  );
}
