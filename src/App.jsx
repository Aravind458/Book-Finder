import React, { useState, useEffect } from 'react'
import './App.css'
import BookDetailsModal from './components/BookDetailsModal'
import FavoritesPanel from './components/FavoritesPanel'
import FilterModal from './components/FilterModal'
import Pagination from './components/Pagination'

const LS_KEY = 'bookfinder:favorites'

export default function App() {
  const [query, setQuery] = useState('')
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedBook, setSelectedBook] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [favorites, setFavorites] = useState([])
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false)
  const [filters, setFilters] = useState({
    yearFrom: '',
    yearTo: '',
    language: '',
    hasCover: false,
    subject: ''
  })
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [totalResults, setTotalResults] = useState(0)

  // Load favorites from localStorage on component mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem(LS_KEY)
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites))
    }
  }, [])

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(favorites))
  }, [favorites])

  const handleSearch = async (searchQuery, page = 1) => {
    if (!searchQuery.trim()) return
    
    setLoading(true)
    setCurrentPage(page)
    
    try {
      // Build query parameters
      const params = new URLSearchParams({
        q: searchQuery,
        page: page.toString(),
        limit: pageSize.toString()
      })

      // Add filters
      if (filters.language) params.append('language', filters.language)
      if (filters.subject) params.append('subject', filters.subject)

      const response = await fetch(`https://openlibrary.org/search.json?${params.toString()}`)
      const data = await response.json()
      
      let filteredBooks = data.docs || []
      
      // Apply client-side filters
      if (filters.yearFrom) {
        filteredBooks = filteredBooks.filter(book => 
          book.first_publish_year && book.first_publish_year >= parseInt(filters.yearFrom)
        )
      }
      
      if (filters.yearTo) {
        filteredBooks = filteredBooks.filter(book => 
          book.first_publish_year && book.first_publish_year <= parseInt(filters.yearTo)
        )
      }
      
      if (filters.hasCover) {
        filteredBooks = filteredBooks.filter(book => book.cover_i)
      }

      setBooks(filteredBooks)
      setTotalResults(data.numFound || filteredBooks.length)
    } catch (error) {
      console.error('Search failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    handleSearch(query, 1)
  }

  const handleBookClick = (book) => {
    setSelectedBook(book)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedBook(null)
  }

  const toggleFavorite = (book) => {
    const isFavorite = favorites.some(fav => fav.key === book.key)
    
    if (isFavorite) {
      setFavorites(favorites.filter(fav => fav.key !== book.key))
    } else {
      setFavorites([...favorites, book])
    }
  }

  const removeFavorite = (book) => {
    setFavorites(favorites.filter(fav => fav.key !== book.key))
  }

  const handleFiltersApply = (newFilters) => {
    setFilters(newFilters)
    if (query) {
      handleSearch(query, 1)
    }
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
    if (query) {
      handleSearch(query, page)
    }
  }

  const handlePageSizeChange = (newPageSize) => {
    setPageSize(newPageSize)
    setCurrentPage(1)
    if (query) {
      handleSearch(query, 1)
    }
  }

  const isFavorite = (book) => {
    return favorites.some(fav => fav.key === book.key)
  }

  const totalPages = Math.ceil(totalResults / pageSize)

  return (
    <div className="min-h-screen p-6 app-hero">
      <div className="container container-max mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">📚 BookFinder</h1>
          <p className="text-gray-600 text-lg">Discover your next great read with AI assistance</p>
        </header>

        {/* Search Bar */}
        <div className="glass-card rounded-2xl p-6 mb-6 card-shadow">
          <form onSubmit={handleSubmit} className="w-full">
            <div className="flex gap-3 mb-4">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for books by title, author, or subject..."
                className="flex-1 px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button 
                type="button"
                onClick={() => setIsFilterModalOpen(true)}
                className="px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                🔍 Filters
              </button>
              <button 
                type="submit" 
                disabled={loading}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
              >
                {loading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </form>
        </div>

        {/* Favorites Panel */}
        <FavoritesPanel 
          favorites={favorites} 
          onRemove={removeFavorite}
          onBookClick={handleBookClick}
        />

        {/* Loading State */}
        {loading && (
          <div className="text-center py-8">
            <div className="text-lg text-gray-600">🔍 Searching for books...</div>
          </div>
        )}

        {/* Search Results */}
        {books.length > 0 && (
          <>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {books.map((book, index) => (
                <div 
                  key={book.key || index} 
                  className="glass-card rounded-lg p-4 card-shadow cursor-pointer hover:card-shadow-hover transition-all duration-200"
                  onClick={() => handleBookClick(book)}
                >
                  <div className="flex gap-3">
                    <img 
                      src={book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` : '/src/assets/placeholder-cover.svg'} 
                      alt={book.title} 
                      className="w-20 h-28 object-cover rounded shadow-sm"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h3 className="font-semibold text-slate-800 text-sm hover:text-indigo-600 transition-colors flex-1">
                          {book.title || 'Untitled'}
                        </h3>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleFavorite(book)
                          }}
                          className="text-2xl ml-2 favorite-btn"
                        >
                          {isFavorite(book) ? '❤️' : '🤍'}
                        </button>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">
                        {(book.author_name && book.author_name.join(', ')) || 'Unknown Author'}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {book.first_publish_year ? `Published: ${book.first_publish_year}` : 'Year unknown'}
                      </p>
                      {book.subject && book.subject.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {book.subject.slice(0, 2).map((subject, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs"
                            >
                              {subject}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="mt-3 text-xs text-indigo-600 text-center">
                    👆 Click to view details
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              pageSize={pageSize}
              onPageSizeChange={handlePageSizeChange}
              totalResults={totalResults}
            />
          </>
        )}

        {/* No Results */}
        {!loading && books.length === 0 && query && (
          <div className="text-center py-8 text-gray-600">
            No books found for "{query}"
          </div>
        )}

        {/* Book Details Modal */}
        <BookDetailsModal
          book={selectedBook}
          isOpen={isModalOpen}
          onClose={closeModal}
        />

        {/* Filter Modal */}
        <FilterModal
          isOpen={isFilterModalOpen}
          onClose={() => setIsFilterModalOpen(false)}
          onApply={handleFiltersApply}
          currentFilters={filters}
        />
      </div>
    </div>
  )
}
