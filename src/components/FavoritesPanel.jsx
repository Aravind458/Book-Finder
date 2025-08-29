import React from 'react'

export default function FavoritesPanel({ favorites, onRemove, onBookClick }) {
  if (!favorites || favorites.length === 0) return null

  return (
    <div className="glass-card rounded-xl p-4 mb-6 card-shadow">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">❤️</span>
        <h3 className="text-lg font-semibold text-slate-800">Your Favorites</h3>
        <span className="text-sm text-gray-500">({favorites.length})</span>
      </div>
      
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {favorites.map((book) => (
          <div 
            key={book.key} 
            className="p-3 bg-white rounded-lg border border-slate-200 hover:border-indigo-300 transition-colors cursor-pointer"
            onClick={() => onBookClick(book)}
          >
            <div className="flex gap-3">
              <img 
                src={book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-S.jpg` : '/src/assets/placeholder-cover.svg'} 
                alt={book.title} 
                className="w-16 h-20 object-cover rounded shadow-sm"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-slate-800 text-sm line-clamp-2">
                  {book.title || 'Untitled'}
                </h4>
                <p className="text-xs text-gray-600 mt-1 line-clamp-1">
                  {(book.author_name && book.author_name.join(', ')) || 'Unknown Author'}
                </p>
                <div className="mt-2 flex justify-between items-center">
                  <span className="text-xs text-gray-500">
                    {book.first_publish_year || 'Year unknown'}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onRemove(book)
                    }}
                    className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs hover:bg-red-200 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


