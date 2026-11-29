import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL

function BookDetail() {
  const { id } = useParams()

  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchBook() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(`${API_URL}/books/${id}`, {
          signal: controller.signal
        })

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? 'Book not found.'
              : 'Failed to fetch book details.'
          )
        }

        const data = await response.json()
        setBook(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchBook()

    return () => controller.abort()
  }, [id])

  if (loading) {
    return (
      <div className="detail-state">
        <div className="detail-skeleton"></div>
        <p>Loading book details...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="detail-state state-message error-message">
        <h2>Unable to display book</h2>
        <p>{error}</p>
        <Link to="/">Return to catalog</Link>
      </div>
    )
  }

  if (!book) {
    return (
      <div className="detail-state">
        <h2>Book not found</h2>
        <Link to="/">Return to catalog</Link>
      </div>
    )
  }

  return (
    <div className="detail-page">
      <header className="site-header">
        <Link to="/" className="brand">
          📚 Library Catalog
        </Link>
      </header>

      <main className="detail-container">
        <Link to="/" className="back-link">
          ← Back to catalog
        </Link>

        <div className="detail-card">
          <div className="detail-cover">
            {book.coverImage ? (
              <img src={book.coverImage} alt={book.title} />
            ) : (
              <div className="cover-placeholder detail-placeholder">
                <span>📚</span>
                <p>{book.title}</p>
              </div>
            )}
          </div>

          <div className="detail-content">
            <p className="eyebrow">BOOK DETAILS</p>

            <h1>{book.title}</h1>

            <p className="detail-author">
              By {book.author}
            </p>

            <div className="detail-meta">
              <p>
                <strong>Genre:</strong>{' '}
                {book.genre?.name || book.genreName || 'Not specified'}
              </p>

              <p>
                <strong>ISBN:</strong>{' '}
                {book.isbn || 'Not specified'}
              </p>

              <p>
                <strong>Published:</strong>{' '}
                {book.publishedYear || book.publicationYear || 'Not specified'}
              </p>
            </div>

            <h3>About this book</h3>

            <p className="book-description">
              {book.description || 'No description available for this book.'}
            </p>

            <p>
              <strong>Availability:</strong>{' '}
              {book.availableCopies !== undefined
                ? `${book.availableCopies} available`
                : book.status || 'Not specified'}
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default BookDetail


import { useReadingList } from '../context/ReadingListContext';

const BookDetail = ({ book }) => {
  const { addBook, removeBook, readingList } = useReadingList();

  const isAdded = readingList.some(
    (item) => item.id === book.id
  );

  return (
    <div>
      <h2>{book.title}</h2>
      <p>{book.author}</p>

      {isAdded ? (
        <button onClick={() => removeBook(book.id)}>
          Remove from Reading List
        </button>
      ) : (
        <button onClick={() => addBook(book)}>
          Add to Reading List
        </button>
      )}
    </div>
  );
};

export default BookDetail;
