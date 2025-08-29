import React, { useState, useEffect } from 'react'
import { aiService } from '../utils/aiService'

export default function AISearchSuggestions({ query, onSuggestionClick, visible = false }) {
  const [suggestions, setSuggestions] = useState([])
  const [loading, setLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)

  useEffect(() => {
    if (query && query.length > 2 && visible) {
      setShowSuggestions(true)
      loadSuggestions(query)
    } else {
      setShowSuggestions(false)
      setSuggestions([])
    }
  }, [query, visible])

  const loadSuggestions = async (searchQuery) => {
    setLoading(true)
    try {
      const aiSuggestions = await aiService.getSearchSuggestions(searchQuery)
      setSuggestions(aiSuggestions)
    } catch (error) {
      console.error('Failed to load AI suggestions:', error)
      setSuggestions([])
    } finally {
      setLoading(false)
    }
  }

  const handleSuggestionClick = (suggestion) => {
    onSuggestionClick(suggestion)
    setShowSuggestions(false)
  }

  if (!showSuggestions || suggestions.length === 0) return null

  return (
    <div className="mt-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
          <span className="text-white text-xs font-bold">AI</span>
        </div>
        <h4 className="font-semibold text-slate-700">AI-Powered Suggestions</h4>
        {loading && (
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        )}
      </div>
      
      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => handleSuggestionClick(suggestion)}
            className="px-3 py-2 bg-white hover:bg-blue-50 border border-blue-200 rounded-lg text-sm text-slate-700 hover:text-blue-700 transition-colors duration-200 hover:shadow-sm"
          >
            {suggestion}
          </button>
        ))}
      </div>
      
      <p className="text-xs text-slate-500 mt-2">
        💡 Click any suggestion to enhance your search
      </p>
    </div>
  )
}
