
import { useState } from 'react';

const SpaceBookingPage = () => {
  const [spaceId, setSpaceId] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage('');
    setError('');

    if (startTime >= endTime) {
      setError('End time must be later than start time.');
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem('token');

      const response = await fetch(
        'http://localhost:3000/bookings',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            spaceId: Number(spaceId),
            date,
            startTime,
            endTime
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || 'Booking failed'
        );
      }

      setMessage('Space booked successfully!');

      setSpaceId('');
      setDate('');
      setStartTime('');
      setEndTime('');
    } catch (err) {
      setError(err.message || 'Unable to submit booking');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Book a Study Space</h2>

      {message && (
        <p style={{ color: 'green' }}>{message}</p>
      )}

      {error && (
        <p style={{ color: 'red' }}>{error}</p>
      )}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Select Space</label>

          <select
            value={spaceId}
            onChange={(e) => setSpaceId(e.target.value)}
            required
          >
            <option value="">Choose a space</option>

            <option value="1">Study Room 1</option>
            <option value="2">Study Room 2</option>
            <option value="3">Discussion Room</option>
          </select>
        </div>

        <div>
          <label>Date</label>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            required
          />
        </div>

        <div>
          <label>Start Time</label>

          <input
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
          />
        </div>

        <div>
          <label>End Time</label>

          <input
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Book Space'}
        </button>
      </form>
    </div>
  );
};

export default SpaceBookingPage;
