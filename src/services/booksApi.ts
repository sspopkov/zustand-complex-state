export type Book = {
  id: string
  title: string
  author: string
  price: number
  coverUrl?: string
}

const normalizeBook = (doc: any): Book => {
  const id = String(doc.key || doc.cover_edition_key || doc.edition_key?.[0] || crypto.randomUUID())
  const title = String(doc.title || 'Untitled')
  const author = String(doc.author_name?.[0] || 'Unknown')
  // "Цена" для демо — псевдослучайная на основе количества страниц
  const price = Math.max(5, Math.round(((doc.number_of_pages_median || 200) / 50) * 5))
  const coverUrl = doc.cover_i
    ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
    : undefined

  return { id, title, author, price, coverUrl }
}

export const searchBooks = async (query: string): Promise<Book[]> => {
  if (!query.trim()) return []
  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=20`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Fetch failed: ${res.status}`)
  const data = await res.json()
  const docs = Array.isArray(data?.docs) ? data.docs : []
  return docs.map(normalizeBook)
}
