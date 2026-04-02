"use client";

import { useState } from "react";
import Link from "next/link";
import { ConfigSelector } from "@/components/ConfigSelector";
import { WorkerInputForm } from "@/components/WorkerInputForm";
import { OutputDisplay } from "@/components/OutputDisplay";
import { runConfigWorker, WorkerResult } from "@/lib/api";

export default function Dashboard() {
  const [selectedConfig, setSelectedConfig] = useState<string | null>(null);
  const [result, setResult] = useState<WorkerResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelectConfig = (config: string) => {
    setSelectedConfig(config);
    setResult(null);
    setError(null);
  };

  const handleSubmitForm = async (formData: Record<string, string>) => {
    if (!selectedConfig) {
      setError("Please select a config first");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await runConfigWorker(selectedConfig, formData);
      setResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to run worker");
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100'>
      {/* Header */}
      <header className='bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40'>
        <div className='max-w-6xl mx-auto px-6 py-4 flex justify-between items-center'>
          <div>
            <h1 className='text-2xl font-bold text-blue-600'>
              Worker AI Dashboard
            </h1>
            <p className='text-sm text-gray-600'>Tạo nội dung với AI</p>
          </div>
          <Link
            href='/'
            className='text-gray-600 hover:text-gray-900 transition'
          >
            ← Quay lại
          </Link>
        </div>
      </header>

      <div className='py-8 px-4'>
        <div className='max-w-6xl mx-auto'>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
            {/* Left Panel - Config Selection */}
            <div className='lg:col-span-1'>
              <div className='bg-white rounded-lg shadow-lg p-6 sticky top-20'>
                <ConfigSelector
                  onSelect={handleSelectConfig}
                  loading={loading}
                />
                {selectedConfig && (
                  <div className='mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg'>
                    <p className='text-sm font-medium text-blue-900'>
                      ✓ Selected:{" "}
                      <span className='font-bold'>{selectedConfig}</span>
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Panel - Form & Results */}
            <div className='lg:col-span-2 space-y-6'>
              {/* Form */}
              {selectedConfig && (
                <div className='bg-white rounded-lg shadow-lg p-6'>
                  <h2 className='text-2xl font-bold text-blue-600 mb-4'>
                    Input Parameters
                  </h2>
                  <WorkerInputForm
                    onSubmit={handleSubmitForm}
                    loading={loading}
                    selectedConfig={selectedConfig}
                  />
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className='p-4 bg-red-50 border border-red-200 rounded-lg'>
                  <p className='text-red-800 font-medium'>Error:</p>
                  <p className='text-red-600 text-sm mt-1'>{error}</p>
                </div>
              )}

              {/* Results */}
              {result && (
                <div className='bg-white rounded-lg shadow-lg p-6'>
                  <OutputDisplay result={result} />
                </div>
              )}

              {/* No Config Selected */}
              {!selectedConfig && (
                <div className='bg-white rounded-lg shadow-lg p-8 text-center'>
                  <p className='text-gray-500 text-lg'>
                    Please select a configuration from the left panel to get
                    started
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
