const SEARCH_URL = 'https://openlibrary.org/search.json'
const COVER_URL = (coverId) => `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`

export async function searchBooks(q, page = 1) {
  if (!q) return { docs: [], numFound: 0 }
  const url = `${SEARCH_URL}?q=${encodeURIComponent(q)}&page=${page}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Open Library search failed')
  const data = await res.json()
  return data
}

// Advanced: supports field-based queries and optional filters
// options: { q, field: 'all'|'title'|'author'|'subject'|'isbn', page, language }
export async function searchBooksAdvanced(options) {
  const { q, field = 'all', page = 1, language, sort } = options || {}
  if (!q) return { docs: [], numFound: 0 }

  const params = new URLSearchParams()
  // Map field to server-side parameter when possible
  if (field === 'title') params.set('title', q)
  else if (field === 'author') params.set('author', q)
  else if (field === 'subject') params.set('subject', q)
  else if (field === 'isbn') params.set('isbn', q)
  else params.set('q', q)

  params.set('page', String(page))
  if (language) params.set('language', language)
  if (sort === 'new') params.set('sort', 'new')
  if (sort === 'old') params.set('sort', 'old')

  const url = `${SEARCH_URL}?${params.toString()}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Open Library search failed')
  const data = await res.json()
  return data
}

export function getCover(coverId) {
  return coverId ? COVER_URL(coverId) : '/src/assets/placeholder-cover.svg'
}


