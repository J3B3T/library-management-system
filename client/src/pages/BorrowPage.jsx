
import { useEffect, useState } from 'react';
import api from '../services/api';

export default function BorrowPage() {
  const [requests, setRequests] = useState([]);
  const [books, setBooks] = useState([]);
  const [bookId, setBookId] = useState('');
  const [message, setMessage] = useState('');

  async function loadData() {
    const [requestResponse, bookResponse] =
      await Promise.all([
        api.get('/borrow-requests/my'),
        api.get('/books'),
      ]);

    setRequests(requestResponse.data);

    setBooks(
      Array.isArray(bookResponse.data)
        ? bookResponse.data
        : bookResponse.data.data || []
    );
  }

  useEffect(() => {
    loadData().catch(() => {
      setMessage('Unable to load borrowing information');
    });
  }, []);

  async function submitRequest(e) {
    e.preventDefault();

    try {
      await api.post('/borrow-requests', { bookId });

      setMessage('Borrowing request submitted successfully');

      setBookId('');
      await loadData();
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Unable to submit request'
      );
    }
  }

  return (
    <main className="container">
      <h1>Book Borrowing</h1>

      <form onSubmit={submitRequest}>
        <select
          value={bookId}
          onChange={(e) => setBookId(e.target.value)}
          required
        >
          <option value="">Select a book</option>

          {books
            .filter((book) => book.availableCopies > 0)
            .map((book) => (
              <option key={book.id} value={book.id}>
                {book.title}
              </option>
            ))}
        </select>

        <button type="submit">
          Request Book
        </button>
      </form>

      <p>{message}</p>

      <h2>My Borrowing Requests</h2>

      {requests.map((request) => (
        <div className="request-card" key={request.id}>
          <h3>{request.book.title}</h3>

          <p>
            Status: {request.status}
          </p>

          <p>
            Requested: {new Date(
              request.requestedAt
            ).toLocaleDateString()}
          </p>
        </div>
      ))}
    </main>
  );
}
