import React, { useState, useEffect } from 'react'

export default function FilterModal({ isOpen, onClose, onApply, currentFilters }) {
  const [filters, setFilters] = useState({
    yearFrom: '',
    yearTo: '',
    language: '',
    hasCover: false,
    subject: ''
  })

  useEffect(() => {
    if (isOpen && currentFilters) {
      setFilters(currentFilters)
    }
  }, [isOpen, currentFilters])

  const handleChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const handleApply = () => {
    onApply(filters)
    onClose()
  }

  const handleReset = () => {
    const resetFilters = {
      yearFrom: '',
      yearTo: '',
      language: '',
      hasCover: false,
      subject: ''
    }
    setFilters(resetFilters)
    onApply(resetFilters)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-md w-full">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-slate-800">Filter Books</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Year Range */}
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Publication Year</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  From Year
                </label>
                <input
                  type="number"
                  min="1000"
                  max="2030"
                  value={filters.yearFrom}
                  onChange={(e) => handleChange('yearFrom', e.target.value)}
                  placeholder="1900"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  To Year
                </label>
                <input
                  type="number"
                  min="1000"
                  max="2030"
                  value={filters.yearTo}
                  onChange={(e) => handleChange('yearTo', e.target.value)}
                  placeholder="2024"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* Language */}
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Language</h3>
            <select
              value={filters.language}
              onChange={(e) => handleChange('language', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Any Language</option>
              <option value="eng">English</option>
              <option value="spa">Spanish</option>
              <option value="fre">French</option>
              <option value="ger">German</option>
              <option value="ita">Italian</option>
              <option value="por">Portuguese</option>
              <option value="rus">Russian</option>
              <option value="chi">Chinese</option>
              <option value="jpn">Japanese</option>
              <option value="kor">Korean</option>
            </select>
          </div>

          {/* Subject */}
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Subject</h3>
            <input
              type="text"
              value={filters.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              placeholder="e.g., fiction, science, history"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Has Cover */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="hasCover"
              checked={filters.hasCover}
              onChange={(e) => handleChange('hasCover', e.target.checked)}
              className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
            />
            <label htmlFor="hasCover" className="ml-2 text-sm text-gray-700">
              Only show books with covers
            </label>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 p-6 border-t border-gray-200">
          <button
            onClick={handleReset}
            className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Reset
          </button>
          <button
            onClick={handleApply}
            className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  )
}
