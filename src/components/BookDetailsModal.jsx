import React, { useEffect, useState } from 'react'

export default function BookDetailsModal({ book, isOpen, onClose }) {
  const [bookDetails, setBookDetails] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isOpen && book) {
      loadBookDetails()
    }
  }, [isOpen, book])

  const loadBookDetails = async () => {
    if (!book.key) return
    
    setLoading(true)
    try {
      // Try to get more details from Open Library
      const response = await fetch(`https://openlibrary.org${book.key}.json`)
      if (response.ok) {
        const details = await response.json()
        setBookDetails(details)
      }
    } catch (error) {
      console.error('Failed to load book details:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen || !book) return null

  const coverUrl = book.cover_i 
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg` 
    : '/src/assets/placeholder-cover.svg'

  const openLibraryUrl = `https://openlibrary.org${book.key}`

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-slate-800">Book Details</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex gap-6">
            {/* Book Cover */}
            <div className="flex-shrink-0">
              <img
                src={coverUrl}
                alt={book.title}
                className="w-48 h-72 object-cover rounded-lg shadow-lg"
              />
            </div>

            {/* Book Information */}
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-slate-800 mb-3">
                {book.title || 'Untitled'}
              </h1>
              
              <div className="space-y-3">
                {/* Author */}
                {book.author_name && book.author_name.length > 0 && (
                  <div>
                    <span className="text-sm font-semibold text-gray-600">Author:</span>
                    <p className="text-lg text-slate-700">
                      {book.author_name.join(', ')}
                    </p>
                  </div>
                )}

                {/* Publication Year */}
                {book.first_publish_year && (
                  <div>
                    <span className="text-sm font-semibold text-gray-600">First Published:</span>
                    <p className="text-lg text-slate-700">{book.first_publish_year}</p>
                  </div>
                )}

                {/* Publisher */}
                {book.publisher && book.publisher.length > 0 && (
                  <div>
                    <span className="text-sm font-semibold text-gray-600">Publisher:</span>
                    <p className="text-lg text-slate-700">
                      {book.publisher.slice(0, 3).join(', ')}
                    </p>
                  </div>
                )}

                {/* Language */}
                {book.language && book.language.length > 0 && (
                  <div>
                    <span className="text-sm font-semibold text-gray-600">Language:</span>
                    <p className="text-lg text-slate-700">
                      {book.language.map(lang => {
                        const langNames = {
                          'eng': 'English',
                          'spa': 'Spanish',
                          'fre': 'French',
                          'ger': 'German',
                          'ita': 'Italian',
                          'por': 'Portuguese',
                          'rus': 'Russian',
                          'chi': 'Chinese',
                          'jpn': 'Japanese',
                          'kor': 'Korean'
                        }
                        return langNames[lang] || lang
                      }).join(', ')}
                    </p>
                  </div>
                )}

                {/* Number of Editions */}
                {book.edition_count && (
                  <div>
                    <span className="text-sm font-semibold text-gray-600">Editions:</span>
                    <p className="text-lg text-slate-700">{book.edition_count} edition(s)</p>
                  </div>
                )}
              </div>

              {/* Subjects */}
              {book.subject && book.subject.length > 0 && (
                <div className="mt-6">
                  <span className="text-sm font-semibold text-gray-600">Subjects:</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {book.subject.slice(0, 8).map((subject, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Description */}
              {bookDetails?.description && (
                <div className="mt-6">
                  <span className="text-sm font-semibold text-gray-600">Description:</span>
                  <p className="text-slate-700 mt-2 leading-relaxed">
                    {typeof bookDetails.description === 'string' 
                      ? bookDetails.description 
                      : bookDetails.description.value || 'No description available'
                    }
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="mt-8 flex gap-3">
                <a
                  href={openLibraryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  📚 View on Open Library
                </a>
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
