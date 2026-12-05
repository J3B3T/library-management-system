
import { useEffect, useState } from 'react';
import api from '../services/api';

export default function LibrarianDashboard() {
  const [requests, setRequests] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState('');

  async function loadData() {
    const [requestResponse, bookingResponse] =
      await Promise.all([
        api.get('/borrow-requests'),
        api.get('/bookings'),
      ]);

    setRequests(requestResponse.data);
    setBookings(bookingResponse.data);
  }

  useEffect(() => {
    loadData().catch(() => {
      setMessage('Unable to load dashboard');
    });
  }, []);

  async function updateRequest(id, action) {
    try {
      await api.patch(
        `/borrow-requests/${id}/${action}`
      );

      setMessage(`Request ${action}d successfully`);

      await loadData();
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Unable to update request'
      );
    }
  }

  return (
    <main className="container">
      <h1>Librarian Dashboard</h1>

      <p>{message}</p>

      <h2>Borrowing Requests</h2>

      {requests.map((request) => (
        <div className="request-card" key={request.id}>
          <h3>{request.book.title}</h3>

          <p>Student: {request.user.name}</p>
          <p>Status: {request.status}</p>

          {request.status === 'PENDING' && (
            <>
              <button
                onClick={() =>
                  updateRequest(request.id, 'approve')
                }
              >
                Approve
              </button>

              <button
                onClick={() =>
                  updateRequest(request.id, 'reject')
                }
              >
                Reject
              </button>
            </>
          )}

          {request.status === 'APPROVED' && (
            <button
              onClick={() =>
                updateRequest(request.id, 'return')
              }
            >
              Record Return
            </button>
          )}
        </div>
      ))}

      <h2>Study Space Bookings</h2>

      {bookings.map((booking) => (
        <div className="request-card" key={booking.id}>
          <h3>{booking.space.name}</h3>

          <p>Student: {booking.user.name}</p>
          <p>Status: {booking.status}</p>

          <p>
            {new Date(booking.startTime).toLocaleString()}
          </p>
        </div>
      ))}
    </main>
  );
}
