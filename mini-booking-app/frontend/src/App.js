import React, { useState, useEffect } from 'react';
import BookingList from './components/BookingList';
import BookingForm from './components/BookingForm';
import './App.css';

const API_BASE_URL = 'http://localhost:3001';

function App() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE_URL}/bookings`);
      const data = await response.json();
      
      if (data.success) {
        setBookings(data.data);
      } else {
        setError(data.error || 'Failed to fetch bookings');
      }
    } catch (err) {
      setError('Failed to connect to the server. Make sure the backend is running on port 3001.');
    } finally {
      setLoading(false);
    }
  };

  const addBooking = async (bookingData) => {
    try {
      setError(null);
      const response = await fetch(`${API_BASE_URL}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setSuccessMessage('Booking created successfully!');
        await fetchBookings();
        setTimeout(() => setSuccessMessage(''), 3000);
      } else {
        setError(data.error || 'Failed to create booking');
        if (data.details) {
          setError(data.details.join(', '));
        }
      }
    } catch (err) {
      setError('Failed to connect to the server. Make sure the backend is running on port 3001.');
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            🛥️ Mini Booking App
          </h1>
          <p className="text-gray-600">
            Book your perfect yacht rental experience
          </p>
        </header>

        {successMessage && (
          <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
            {successMessage}
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Create New Booking
            </h2>
            <BookingForm onSubmit={addBooking} />
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Existing Bookings
            </h2>
            <BookingList 
              bookings={bookings} 
              loading={loading} 
              error={error}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
