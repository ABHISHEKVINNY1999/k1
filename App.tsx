
import React, { useState, useEffect, useCallback } from 'react';
import { SearchForm } from './components/SearchForm';
import { BookList } from './components/BookList';
import { type Book } from './types';

const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [category, setCategory] = useState<string>('science_fiction');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBooks = useCallback(async (searchCategory: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://openlibrary.org/subjects/${searchCategory}.json?limit=30`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data.works && data.works.length > 0) {
        setBooks(data.works);
      } else {
        setBooks([]);
        setError('No books found for this category. Try another one!');
      }
    } catch (e) {
      setError(e instanceof Error ? `Failed to fetch books: ${e.message}` : 'An unknown error occurred.');
      setBooks([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (category) {
      fetchBooks(category);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, fetchBooks]);

  const handleSearch = (newCategory: string) => {
    const formattedCategory = newCategory.toLowerCase().replace(/\s+/g, '_');
    setCategory(formattedCategory);
  };
  
  const Loader: React.FC = () => (
    <div className="flex justify-center items-center py-10">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-500"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <main className="container mx-auto px-4 py-8">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 mb-2">
            Book Explorer
          </h1>
          <p className="text-lg text-gray-400">
            Discover books from your favorite categories.
          </p>
        </header>
        
        <SearchForm onSearch={handleSearch} loading={loading} />

        <div className="mt-12">
          {loading ? (
            <Loader />
          ) : error ? (
            <div className="text-center py-10 px-4 bg-red-900/20 border border-red-500/30 rounded-lg">
              <p className="text-red-400 text-xl">{error}</p>
            </div>
          ) : (
            <BookList books={books} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
