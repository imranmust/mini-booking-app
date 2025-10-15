const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(bodyParser.json());

const DATA_FILE = path.join(__dirname, 'bookings.json');

if (!fs.existsSync(DATA_FILE)) {
  const initialData = [
    {
      id: 1,
      customer_name: "John Doe",
      yacht_name: "Ocean Breeze",
      start_date: "2024-02-15",
      end_date: "2024-02-20",
      price: 2500
    },
    {
      id: 2,
      customer_name: "Jane Smith",
      yacht_name: "Sea Explorer",
      start_date: "2024-03-01",
      end_date: "2024-03-05",
      price: 3200
    }
  ];
  fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
}

const readBookings = () => {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading bookings:', error);
    return [];
  }
};

const writeBookings = (bookings) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(bookings, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing bookings:', error);
    return false;
  }
};

const validateBooking = (booking) => {
  const errors = [];
  
  if (!booking.customer_name || booking.customer_name.trim() === '') {
    errors.push('Customer name is required');
  }
  
  if (!booking.yacht_name || booking.yacht_name.trim() === '') {
    errors.push('Yacht name is required');
  }
  
  if (!booking.start_date) {
    errors.push('Start date is required');
  }
  
  if (!booking.end_date) {
    errors.push('End date is required');
  }
  
  if (booking.start_date && booking.end_date) {
    const startDate = new Date(booking.start_date);
    const endDate = new Date(booking.end_date);
    
    if (startDate >= endDate) {
      errors.push('End date must be after start date');
    }
  }
  
  if (!booking.price || isNaN(booking.price) || booking.price <= 0) {
    errors.push('Price must be a positive number');
  }
  
  return errors;
};

app.get('/bookings', (req, res) => {
  try {
    const bookings = readBookings();
    res.json({
      success: true,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch bookings'
    });
  }
});

app.post('/bookings', (req, res) => {
  try {
    const newBooking = req.body;
    
    const validationErrors = validateBooking(newBooking);
    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: validationErrors
      });
    }
    
    const bookings = readBookings();
    
    const newId = bookings.length > 0 ? Math.max(...bookings.map(b => b.id)) + 1 : 1;
    
    const booking = {
      id: newId,
      customer_name: newBooking.customer_name.trim(),
      yacht_name: newBooking.yacht_name.trim(),
      start_date: newBooking.start_date,
      end_date: newBooking.end_date,
      price: parseFloat(newBooking.price)
    };
    
    bookings.push(booking);
    
    if (writeBookings(bookings)) {
      res.status(201).json({
        success: true,
        data: booking,
        message: 'Booking created successfully'
      });
    } else {
      res.status(500).json({
        success: false,
        error: 'Failed to save booking'
      });
    }
  } catch (error) {
    console.error('Error creating booking:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Mini Booking API is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 Mini Booking API server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`📋 Bookings API: http://localhost:${PORT}/bookings`);
});
