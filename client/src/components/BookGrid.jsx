import { useState, useEffect } from 'react'
import BookCard from './BookCard'

const API_URL = import.meta.env.VITE_API_URL

function BookGrid({ genreId, search, sortBy }) {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchBooks() {
      setLoading(true)
      setError('')

      try {
        const params = new URLSearchParams()

        if (genreId) {
          params.append('genreId', genreId)
        }

        if (search.trim()) {
          params.append('search', search.trim())
        }

        const query = params.toString()
        const url = query
          ? `${API_URL}/books?${query}`
          : `${API_URL}/books`

        const response = await fetch(url, {
          signal: controller.signal
        })

        if (!response.ok) {
          throw new Error('Failed to fetch books.')
        }

        const data = await response.json()

        setBooks(Array.isArray(data) ? data : data.books || [])
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchBooks()

    return () => controller.abort()
  }, [genreId, search])

  const sortedBooks = [...books].sort((a, b) => {
    if (sortBy === 'title') {
      return (a.title || '').localeCompare(b.title || '')
    }

    if (sortBy === 'author') {
      return (a.author || '').localeCompare(b.author || '')
    }

    return 0
  })

  if (loading) {
    return (
      <div className="book-grid">
        {Array.from({ length: 6 }).map((_, index) => (
          <div className="book-card skeleton-card" key={index}>
            <div className="skeleton-cover"></div>
            <div className="skeleton-text"></div>
            <div className="skeleton-text short"></div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="state-message error-message">
        <h3>Unable to load books</h3>
        <p>{error}</p>
        <p>Check that your backend server is running.</p>
      </div>
    )
  }

  if (sortedBooks.length === 0) {
    return (
      <div className="state-message empty-message">
        <h3>No books found</h3>
        <p>Try another search term or select a different genre.</p>
      </div>
    )
  }

  return (
    <div className="book-grid">
      {sortedBooks.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  )
}

export default BookGrid