
import React from 'react';
import { type Book } from '../types';

interface BookCardProps {
  book: Book;
}

const BookIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
  </svg>
);


export const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const coverUrl = book.cover_id
    ? `https://covers.openlibrary.org/b/id/${book.cover_id}-M.jpg`
    : null;

  const authors = book.authors.map((author) => author.name).join(', ');

  return (
    <div className="group flex flex-col bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-indigo-500/30 transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative aspect-[2/3] w-full bg-gray-700 flex items-center justify-center">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={`Cover for ${book.title}`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <BookIcon className="w-16 h-16 text-gray-500" />
        )}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-md font-bold text-gray-100 flex-grow" title={book.title}>
          {book.title.length > 40 ? `${book.title.substring(0, 40)}...` : book.title}
        </h3>
        <p className="text-sm text-gray-400 mt-1 truncate" title={authors}>
          {authors || 'Unknown Author'}
        </p>
        {book.first_publish_year && (
             <p className="text-xs text-gray-500 mt-2">{book.first_publish_year}</p>
        )}
      </div>
    </div>
  );
};
