import React, { useEffect, useRef, useState } from 'react'
import AISearchSuggestions from './AISearchSuggestions'

// field: all | title | author | subject | isbn
export default function SearchBar({ onSearch, onClear, onOpenFilters, onAIEnhance }) {
  const [q, setQ] = useState('')
  const [field, setField] = useState('title')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [aiEnhancing, setAiEnhancing] = useState(false)
  const inputRef = useRef(null)

  function submit(e) {
    e.preventDefault()
    onSearch({ q: q.trim(), field })
    setShowSuggestions(false)
  }

  function clear() {
    setQ('')
    setShowSuggestions(false)
    onClear && onClear()
    inputRef.current?.focus()
  }

  async function enhanceWithAI() {
    if (!q.trim()) return
    
    setAiEnhancing(true)
    try {
      if (onAIEnhance) {
        await onAIEnhance(q)
      }
    } finally {
      setAiEnhancing(false)
    }
  }

  useEffect(() => {
    function onKey(e) {
      if (e.key === '/' && document.activeElement !== inputRef.current) {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="w-full">
      <form onSubmit={submit} className="w-full flex flex-col gap-3">
        <div className="flex gap-3 items-stretch">
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            placeholder="Enter book title, author, subject, or ISBN..."
            className="flex-1 px-5 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring search-input"
          />
          <select
            value={field}
            onChange={(e) => setField(e.target.value)}
            className="px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-700"
            aria-label="Choose search field"
          >
            <option value="title">Title</option>
            <option value="author">Author</option>
            <option value="subject">Subject</option>
            <option value="isbn">ISBN</option>
            <option value="all">Anywhere</option>
          </select>
          <button type="button" onClick={onOpenFilters} className="px-5 py-3 rounded-xl bg-slate-100 text-slate-700">
            Filters
          </button>
        </div>
        
        <div className="flex gap-3">
          <button type="submit" className="flex-1 max-w-xs px-5 py-3 text-white rounded-xl btn-gradient shadow-md font-semibold">
            Search Books
          </button>
          <button 
            type="button" 
            onClick={enhanceWithAI}
            disabled={!q.trim() || aiEnhancing}
            className="px-4 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {aiEnhancing ? '🤖 Enhancing...' : '🤖 AI Enhance'}
          </button>
          <button type="button" onClick={clear} className="px-5 py-4 rounded-xl bg-slate-100 text-slate-700">
            Clear
          </button>
        </div>
      </form>

      <AISearchSuggestions
        query={q}
        onSuggestionClick={(suggestion) => setQ(suggestion)}
        visible={showSuggestions}
      />
    </div>
  )
}


