import React from 'react';

const BookingList = ({ bookings, loading, error }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Loading bookings...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="text-red-600 mb-2">⚠️ Error loading bookings</div>
        <div className="text-gray-600 text-sm">{error}</div>
      </div>
    );
  }

  if (bookings.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-500 mb-2">📋 No bookings found</div>
        <div className="text-gray-400 text-sm">Create your first booking using the form!</div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <div className="space-y-4">
      {bookings.map((booking) => (
        <div 
          key={booking.id} 
          className="booking-card bg-gray-50 rounded-lg p-4 border border-gray-200"
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-gray-900 text-lg">
              {booking.customer_name}
            </h3>
            <span className="text-lg font-bold text-blue-600">
              {formatPrice(booking.price)}
            </span>
          </div>
          
          <div className="space-y-1 text-sm text-gray-600">
            <div className="flex items-center">
              <span className="font-medium mr-2">🛥️ Yacht:</span>
              <span>{booking.yacht_name}</span>
            </div>
            
            <div className="flex items-center">
              <span className="font-medium mr-2">📅 Dates:</span>
              <span>
                {formatDate(booking.start_date)} - {formatDate(booking.end_date)}
              </span>
            </div>
            
            <div className="flex items-center">
              <span className="font-medium mr-2">⏱️ Duration:</span>
              <span>
                {Math.ceil((new Date(booking.end_date) - new Date(booking.start_date)) / (1000 * 60 * 60 * 24))} days
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BookingList;
