import React, { useEffect, useState } from 'react'

export default function FiltersModal({ open, initial, onClose, onApply }) {
  const [yearFrom, setYearFrom] = useState('')
  const [yearTo, setYearTo] = useState('')
  const [language, setLanguage] = useState('')
  const [hasCover, setHasCover] = useState(false)

  useEffect(() => {
    if (!open) return
    setYearFrom(initial?.yearFrom || '')
    setYearTo(initial?.yearTo || '')
    setLanguage(initial?.language || '')
    setHasCover(Boolean(initial?.hasCover))
  }, [open])

  if (!open) return null

  function apply() {
    onApply({
      yearFrom: yearFrom ? Number(yearFrom) : undefined,
      yearTo: yearTo ? Number(yearTo) : undefined,
      language: language || undefined,
      hasCover,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg bg-white rounded-2xl shadow-2xl p-6">
        <h3 className="text-xl font-semibold text-slate-800 mb-4">Filters</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-600 mb-1">Year from</label>
            <input type="number" value={yearFrom} onChange={(e) => setYearFrom(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200" />
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-1">Year to</label>
            <input type="number" value={yearTo} onChange={(e) => setYearTo(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200" />
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-1">Language</label>
            <select value={language} onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white">
              <option value="">Any</option>
              <option value="eng">English</option>
              <option value="fre">French</option>
              <option value="spa">Spanish</option>
              <option value="ger">German</option>
              <option value="ita">Italian</option>
              <option value="hin">Hindi</option>
            </select>
          </div>
          <div className="flex items-end">
            <label className="inline-flex items-center gap-2 text-sm text-slate-700">
              <input type="checkbox" checked={hasCover} onChange={(e) => setHasCover(e.target.checked)} />
              With cover image
            </label>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700">Cancel</button>
          <button onClick={apply} className="px-4 py-2 rounded-lg text-white btn-gradient">Apply</button>
        </div>
      </div>
    </div>
  )
}


