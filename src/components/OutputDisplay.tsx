"use client";

import { WorkerResult } from "@/lib/api";

export function OutputDisplay({ result }: { result: WorkerResult | null }) {
  if (!result) {
    return (
      <div className='p-8 bg-gray-50 rounded-lg border border-gray-200 text-center text-gray-500'>
        Run a worker to see output here
      </div>
    );
  }

  const output = result.result?.output;

  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between'>
        <h3 className='text-lg font-semibold text-blue-600'>Result</h3>
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${
            result.success
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {result.success ? "✓ Success" : "✗ Failed"}
        </span>
      </div>

      {output && (
        <div className='space-y-2'>
          <h4 className='font-medium text-blue-600'>Generated Content</h4>
          <div className='p-4 bg-white border border-gray-200 rounded-lg max-h-96 overflow-y-auto'>
            <p className='text-gray-700 whitespace-pre-wrap text-sm'>
              {output}
            </p>
          </div>
        </div>
      )}

      {result.logs.length > 0 && (
        <div className='space-y-2'>
          <h4 className='font-medium text-blue-600'>Execution Steps</h4>
          <div className='space-y-2'>
            {result.logs.map((log, i) => (
              <div
                key={i}
                className={`p-3 rounded-lg text-sm ${
                  log.success
                    ? "bg-green-50 border border-green-200"
                    : "bg-red-50 border border-red-200"
                }`}
              >
                <div className='flex items-start gap-2'>
                  <span className='font-semibold text-gray-900 min-w-fit'>
                    {log.step}:
                  </span>
                  <span
                    className={log.success ? "text-green-700" : "text-red-700"}
                  >
                    {log.message}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {result.errors.length > 0 && (
        <div className='space-y-2'>
          <h4 className='font-medium text-blue-600'>Errors</h4>
          <div className='p-4 bg-red-50 border border-red-200 rounded-lg'>
            <ul className='list-disc list-inside space-y-1 text-red-700 text-sm'>
              {result.errors.map((error: string, i: number) => (
                <li key={i}>{error}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
