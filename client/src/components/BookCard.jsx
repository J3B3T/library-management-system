import { Link } from 'react-router-dom'

function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className="book-card">
      <div className="book-cover">
        {book.coverImage ? (
          <img src={book.coverImage} alt={book.title} />
        ) : (
          <div className="cover-placeholder">
            <span>📚</span>
            <p>{book.title}</p>
          </div>
        )}
      </div>

      <div className="book-info">
        <h3>{book.title}</h3>
        <p className="author">By {book.author}</p>

        <p className="genre">
          {book.genre?.name || book.genreName || 'Book'}
        </p>

        <span className="view-details">View details →</span>
      </div>
    </Link>
  )
}

export default BookCard