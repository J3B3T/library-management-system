
import { useEffect, useState } from 'react';
import api from '../services/api';

export default function BookingPage() {
  const [spaces, setSpaces] = useState([]);
  const [bookings, setBookings] = useState([]);

  const [spaceId, setSpaceId] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('11:00');

  const [message, setMessage] = useState('');

  async function loadData() {
    const [spaceResponse, bookingResponse] =
      await Promise.all([
        api.get('/spaces'),
        api.get('/bookings/my'),
      ]);

    setSpaces(
      spaceResponse.data.filter(
        (space) => space.isAvailable
      )
    );

    setBookings(bookingResponse.data);
  }

  useEffect(() => {
    loadData().catch(() => {
      setMessage('Could not load booking information');
    });
  }, []);

  async function submitBooking(e) {
    e.preventDefault();

    const start = new Date(`${date}T${startTime}:00`);
    const end = new Date(`${date}T${endTime}:00`);

    try {
      await api.post('/bookings', {
        spaceId,
        startTime: start.toISOString(),
        endTime: end.toISOString(),
      });

      setMessage('Study space successfully reserved');

      await loadData();
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Booking failed. Please try again.'
      );
    }
  }

  async function cancelBooking(id) {
    try {
      await api.patch(`/bookings/${id}/cancel`);

      setMessage('Booking cancelled');

      await loadData();
    } catch {
      setMessage('Unable to cancel booking');
    }
  }

  return (
    <main className="container">
      <h1>Reserve a Study Space</h1>

      <form onSubmit={submitBooking}>
        <label>Choose a study space</label>

        <select
          required
          value={spaceId}
          onChange={(e) => setSpaceId(e.target.value)}
        >
          <option value="">Select space</option>

          {spaces.map((space) => (
            <option key={space.id} value={space.id}>
              {space.name} - Capacity: {space.capacity}
            </option>
          ))}
        </select>

        <label>Date</label>

        <input
          type="date"
          required
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <label>Start time</label>

        <input
          type="time"
          required
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
        />

        <label>End time</label>

        <input
          type="time"
          required
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
        />

        <button type="submit">
          Reserve Space
        </button>
      </form>

      <p>{message}</p>

      <h2>My Reservations</h2>

      {bookings.map((booking) => (
        <div className="request-card" key={booking.id}>
          <h3>{booking.space.name}</h3>

          <p>
            {new Date(booking.startTime).toLocaleString()}
            {' - '}
            {new Date(booking.endTime).toLocaleTimeString()}
          </p>

          <p>Status: {booking.status}</p>

          {booking.status === 'CONFIRMED' && (
            <button
              onClick={() => cancelBooking(booking.id)}
            >
              Cancel Booking
            </button>
          )}
        </div>
      ))}
    </main>
  );
}
