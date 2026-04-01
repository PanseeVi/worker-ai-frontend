'use client';

import { useState, useEffect } from 'react';
import { listConfigs, ConfigInfo } from '@/lib/api';

export function ConfigSelector({
  onSelect,
  loading,
}: {
  onSelect: (config: string) => void;
  loading?: boolean;
}) {
  const [configs, setConfigs] = useState<ConfigInfo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await listConfigs();
        setConfigs(data.configs);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load configs');
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, []);

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-gray-900">Select Worker Config</h3>
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {isLoading ? (
          <div className="col-span-full text-center py-8 text-gray-500">
            Loading configs...
          </div>
        ) : configs.length === 0 ? (
          <div className="col-span-full text-center py-8 text-gray-500">
            No configs found
          </div>
        ) : (
          configs.map((config) => (
            <button
              key={config.name}
              onClick={() => onSelect(config.name)}
              disabled={loading}
              className="p-4 border border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition disabled:opacity-50 disabled:cursor-not-allowed text-left"
            >
              <div className="font-semibold text-gray-900">{config.name}</div>
              <div className="text-sm text-gray-600 mt-1">{config.description}</div>
              <div className="text-xs text-gray-500 mt-2">
                {config.steps} steps: {config.step_names.join(' → ')}
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
