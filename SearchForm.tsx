
import React, { useState } from 'react';

interface SearchFormProps {
  onSearch: (category: string) => void;
  loading: boolean;
}

export const SearchForm: React.FC<SearchFormProps> = ({ onSearch, loading }) => {
  const [input, setInput] = useState<string>('Science Fiction');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto flex gap-2 p-2 bg-gray-800/50 rounded-full border border-gray-700 shadow-lg focus-within:border-indigo-500 transition-colors">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="e.g., Fantasy, History, Technology"
        className="w-full bg-transparent px-4 py-2 text-white placeholder-gray-500 focus:outline-none"
        disabled={loading}
      />
      <button
        type="submit"
        disabled={loading}
        className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-full hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-900 disabled:bg-indigo-800 disabled:cursor-not-allowed transition-all duration-300"
      >
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
};
