import React from 'react'
import { getCover } from '../utils/openLibrary'

export default function BookCard({ book, isFav, onToggleFav }) {
  const title = book.title || 'Untitled'
  const author = (book.author_name && book.author_name.join(', ')) || 'Unknown'
  const year = book.first_publish_year || '—'
  const cover = getCover(book.cover_i)

  return (
    <div className="glass-card rounded-xl card-shadow card-shadow-hover p-4 flex gap-4">
      <img src={cover} alt={title} className="w-24 h-36 object-cover rounded shadow-sm" />
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold text-slate-800">{title}</h3>
            <p className="text-sm text-gray-600">{author}</p>
            <p className="text-xs text-gray-500 mt-1">First published: {year}</p>
          </div>
          <button onClick={() => onToggleFav(book)} aria-label="toggle favorite" className="favorite-btn">
            {isFav ? <span className="text-red-500">❤️</span> : <span className="text-gray-400">🤍</span>}
          </button>
        </div>
        {book.subject && book.subject.length > 0 && (
          <div className="mt-3 flex gap-2 flex-wrap">
            {book.subject.slice(0, 3).map((s) => (
              <span key={s} className="text-xs px-2 py-1 bg-indigo-50 text-indigo-700 rounded-full">{s}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}


