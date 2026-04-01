'use client';

import { useState } from 'react';

export function WorkerInputForm({
  onSubmit,
  loading,
  selectedConfig,
}: {
  onSubmit: (data: Record<string, string>) => void;
  loading?: boolean;
  selectedConfig?: string;
}) {
  const [formData, setFormData] = useState<Record<string, string>>({
    topic: '',
    style: 'general',
    word_count: '500',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-900 mb-1">
          Topic
        </label>
        <input
          type="text"
          name="topic"
          value={formData.topic}
          onChange={handleChange}
          disabled={loading}
          placeholder="Enter the topic (e.g., 'Machine Learning')"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-1">
          Style
        </label>
        <select
          name="style"
          value={formData.style}
          onChange={handleChange}
          disabled={loading}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
        >
          <option value="technical">Technical</option>
          <option value="casual">Casual</option>
          <option value="educational">Educational</option>
          <option value="formal">Formal</option>
          <option value="blog">Blog</option>
          <option value="general">General</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-1">
          Word Count
        </label>
        <input
          type="number"
          name="word_count"
          value={formData.word_count}
          onChange={handleChange}
          disabled={loading}
          min="100"
          max="5000"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
        />
      </div>

      <button
        type="submit"
        disabled={loading || !selectedConfig}
        className="w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
      >
        {loading ? 'Running...' : 'Run Worker'}
      </button>
    </form>
  );
}
