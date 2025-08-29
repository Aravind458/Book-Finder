import React, { useState, useEffect } from 'react'
import { aiService } from '../utils/aiService'

export default function AIRecommendations({ favorites, searchHistory, onBookSelect }) {
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(false)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    if (favorites.length > 0 || searchHistory.length > 0) {
      loadRecommendations()
    }
  }, [favorites, searchHistory])

  const loadRecommendations = async () => {
    setLoading(true)
    try {
      const aiRecommendations = await aiService.getRecommendations(favorites, searchHistory)
      setRecommendations(aiRecommendations)
    } catch (error) {
      console.error('Failed to load AI recommendations:', error)
      setRecommendations([])
    } finally {
      setLoading(false)
    }
  }

  const handleBookSelect = (book) => {
    onBookSelect(book)
  }

  if (recommendations.length === 0 && !loading) return null

  return (
    <div className="mb-6 glass-card rounded-xl p-4 card-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">AI</span>
          </div>
          <h3 className="text-lg font-semibold text-slate-800">AI Recommendations</h3>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
        >
          {expanded ? 'Show Less' : 'Show More'}
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-8">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-500 rounded-full animate-bounce"></div>
            <div className="w-4 h-4 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-4 h-4 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
          <span className="text-slate-600 ml-2">AI is thinking...</span>
        </div>
      ) : (
        <div className={`grid gap-3 ${expanded ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
          {recommendations.slice(0, expanded ? recommendations.length : 3).map((book, index) => (
            <div
              key={index}
              className="p-3 bg-white rounded-lg border border-slate-200 hover:border-purple-300 transition-colors cursor-pointer"
              onClick={() => handleBookSelect(book)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-medium text-slate-800 text-sm line-clamp-2">{book.title}</h4>
                  <p className="text-xs text-slate-600 mt-1">{book.author}</p>
                  <span className="inline-block px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full mt-2">
                    {book.genre}
                  </span>
                </div>
                <div className="text-purple-500 text-xs">AI Pick</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-3 text-xs text-slate-500 text-center">
        🤖 Recommendations powered by AI analysis of your reading preferences
      </div>
    </div>
  )
}
