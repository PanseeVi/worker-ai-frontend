"use client";

import { useState } from "react";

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
    topic: "",
    style: "general",
    word_count: "500",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className='space-y-5'>
      <div>
        <label className='block text-sm font-semibold text-blue-600 mb-2'>
          Topic
        </label>
        <input
          type='text'
          name='topic'
          value={formData.topic}
          onChange={handleChange}
          disabled={loading}
          placeholder='e.g., Machine Learning, Web Development'
          className='w-full px-4 py-3 border-2 border-gray-400 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 transition'
          required
        />
      </div>

      <div>
        <label className='block text-sm font-semibold text-blue-600 mb-2'>
          Style
        </label>
        <select
          name='style'
          value={formData.style}
          onChange={handleChange}
          disabled={loading}
          className='w-full px-4 py-3 border-2 border-gray-400 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 transition cursor-pointer appearance-none'
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%231e40af' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 1rem center",
            paddingRight: "2.5rem",
          }}
        >
          <option value='general'>General</option>
          <option value='technical'>Technical</option>
          <option value='casual'>Casual</option>
          <option value='educational'>Educational</option>
          <option value='formal'>Formal</option>
          <option value='blog'>Blog</option>
        </select>
      </div>

      <div>
        <label className='block text-sm font-semibold text-blue-600 mb-2'>
          Word Count
        </label>
        <input
          type='number'
          name='word_count'
          value={formData.word_count}
          onChange={handleChange}
          disabled={loading}
          min='100'
          max='5000'
          className='w-full px-4 py-3 border-2 border-gray-400 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 transition'
        />
      </div>

      <button
        type='submit'
        disabled={loading || !selectedConfig}
        className='w-full px-6 py-3 bg-blue-600 text-white font-semibold text-lg rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition shadow-md hover:shadow-lg'
      >
        {loading ? "Running..." : "Run Worker"}
      </button>
    </form>
  );
}
