# 🛥️ Mini Booking App

A full-stack yacht booking application built with Node.js/Express backend and React frontend.

## 🚀 Features

- **View existing bookings** - Display all yacht bookings in a clean, organized list
- **Add new bookings** - Create new yacht rental bookings with form validation
- **Real-time updates** - Bookings list updates automatically after creating new bookings
- **Responsive design** - Works on desktop and mobile devices
- **Error handling** - Proper error states and user feedback
- **Data validation** - Client and server-side validation for data integrity

## 🏗️ Architecture

This application follows a **headless architecture** with separate frontend and backend applications:

- **Backend**: Node.js/Express API server
- **Frontend**: React SPA (Single Page Application)
- **Communication**: RESTful API over HTTP
- **Data Storage**: JSON file-based storage (easily replaceable with database)

## 📁 Project Structure

```
mini-booking-app/
├── backend/                 # Node.js/Express API
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   └── bookings.json       # Data storage (auto-created)
├── frontend/               # React application
│   ├── public/             # Static assets
│   ├── src/                # React source code
│   │   ├── components/     # React components
│   │   ├── App.js          # Main app component
│   │   └── index.js        # App entry point
│   ├── package.json        # Frontend dependencies
│   └── tailwind.config.js   # Tailwind CSS config
├── ANSWERS.md              # Conceptual questions answers
└── README.md               # This file
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

The backend will start on `http://localhost:3001`

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

The frontend will start on `http://localhost:3000`

## 🔧 API Endpoints

### GET /bookings
Returns all existing bookings.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "customer_name": "John Doe",
      "yacht_name": "Ocean Breeze",
      "start_date": "2024-02-15",
      "end_date": "2024-02-20",
      "price": 2500
    }
  ]
}
```

### POST /bookings
Creates a new booking.

**Request Body:**
```json
{
  "customer_name": "Jane Smith",
  "yacht_name": "Sea Explorer",
  "start_date": "2024-03-01",
  "end_date": "2024-03-05",
  "price": 3200
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "customer_name": "Jane Smith",
    "yacht_name": "Sea Explorer",
    "start_date": "2024-03-01",
    "end_date": "2024-03-05",
    "price": 3200
  },
  "message": "Booking created successfully"
}
```

### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "OK",
  "message": "Mini Booking API is running"
}
```

## 🎨 Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **Body-parser** - Request body parsing

### Frontend
- **React** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Fetch API** - HTTP client

## ✨ Features Implemented

### Core Requirements ✅
- [x] GET /bookings endpoint
- [x] POST /bookings endpoint
- [x] Date validation (end_date after start_date)
- [x] Bookings display (list format)
- [x] New booking form
- [x] Success/error state handling

### Bonus Features ✅
- [x] Separate frontend and backend applications
- [x] Tailwind CSS styling
- [x] JSON file-based data storage
- [x] Responsive design
- [x] Form validation
- [x] Loading states
- [x] Error handling

## 🚀 Running the Application

1. **Start the backend server** (Terminal 1):
   ```bash
   cd backend
   npm install
   npm start
   ```

2. **Start the frontend server** (Terminal 2):
   ```bash
   cd frontend
   npm install
   npm start
   ```

3. **Open your browser** and navigate to `http://localhost:3000`

## 🧪 Testing the Application

1. **View existing bookings** - The app loads with sample data
2. **Create a new booking** - Fill out the form and submit
3. **Test validation** - Try submitting with invalid data (empty fields, end date before start date)
4. **Test error handling** - Stop the backend server and try creating a booking

## 📝 Development Notes

- The backend uses file-based storage (`bookings.json`) for simplicity
- CORS is enabled for cross-origin requests
- The frontend includes comprehensive form validation
- Error states are handled gracefully with user-friendly messages
- The application is fully responsive and works on mobile devices

## 🔮 Future Enhancements

If this were a production application, I would consider:

- Database integration (PostgreSQL, MongoDB)
- User authentication and authorization
- Advanced filtering and search
- Booking management (edit, delete, cancel)
- Payment integration
- Email notifications
- Admin dashboard
- API rate limiting
- Comprehensive testing suite
- CI/CD pipeline
- Docker containerization

## 📧 Contact

For questions about this implementation, please contact: ondrej.h@day8.com
