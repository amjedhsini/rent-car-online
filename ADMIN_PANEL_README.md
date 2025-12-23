# Car Rental Admin Panel

A beautiful, modern admin panel for managing your car rental business with full CRUD operations.

## 🚀 Features

### Admin Dashboard
- **Real-time Statistics**: View total users, cars, and reservations at a glance
- **Recent Reservations**: Monitor the latest bookings
- **Quick Actions**: Navigate to management pages with one click
- **Beautiful UI**: Modern glassmorphism design with smooth animations

### User Management
- View all registered users
- Edit user information (username, family name, email, phone)
- Toggle admin privileges
- Delete users
- Inline editing for quick updates

### Car Management
- View all cars in a beautiful grid layout
- Edit car details (name, type, price, image)
- Delete cars from inventory
- Add new cars via the existing AddCar page
- Visual car cards with images

### Reservation Management
- View all reservations with customer and car details
- Edit reservation information
- Update pickup and return dates
- Delete reservations
- See car images and details in the table

## 🎨 Design Features

- **Glassmorphism UI**: Modern frosted glass effect with backdrop blur
- **Gradient Backgrounds**: Beautiful purple and slate gradients
- **Smooth Animations**: Framer Motion animations for delightful UX
- **Responsive Design**: Works on all screen sizes
- **Hover Effects**: Interactive elements with smooth transitions
- **Color-coded Stats**: Different colors for different metrics

## 🔐 Security

- **JWT Authentication**: Secure token-based authentication
- **Admin Verification**: Middleware to ensure only admins can access
- **Protected Routes**: All admin routes require authentication
- **Password Hashing**: bcrypt for secure password storage

## 📦 Installation & Setup

### 1. Install Dependencies

Backend:
```bash
cd backend
npm install
```

Frontend:
```bash
cd frontend
npm install
```

### 2. Environment Setup

Make sure your `backend/.env` file has:
```env
PORT=8000
MONGO_URI=mongodb://127.0.0.1:27017/location
JWT_SECRET=supersecretkey123
NODE_ENV=development
```

### 3. Create Admin User

Run this command to create the default admin user:
```bash
cd backend
npm run seed-admin
```

**Default Admin Credentials:**
- Email: `admin@carrental.com`
- Password: `admin123456`

⚠️ **IMPORTANT**: Change this password after first login!

### 4. Start the Application

**Using Docker (Recommended):**
```bash
docker-compose up --build
```

**Manual Start:**

Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

## 🌐 Access Points

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **Admin Login**: http://localhost:5173/admin/login
- **Admin Dashboard**: http://localhost:5173/admin/dashboard

## 📱 Admin Routes

| Route | Description |
|-------|-------------|
| `/admin/login` | Admin login page |
| `/admin/dashboard` | Main dashboard with stats |
| `/admin/users` | User management (CRUD) |
| `/admin/cars` | Car management (CRUD) |
| `/admin/reservations` | Reservation management (CRUD) |

## 🔌 API Endpoints

### Admin Authentication
- `POST /api/auth/login` - Login (returns token if user is admin)

### Dashboard
- `GET /api/admin/stats` - Get dashboard statistics

### User Management
- `GET /api/admin/users` - Get all users
- `GET /api/admin/users/:id` - Get single user
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user

### Car Management
- `GET /api/admin/cars` - Get all cars
- `PUT /api/admin/cars/:id` - Update car
- `DELETE /api/admin/cars/:id` - Delete car

### Reservation Management
- `GET /api/admin/reservations` - Get all reservations
- `PUT /api/admin/reservations/:id` - Update reservation
- `DELETE /api/admin/reservations/:id` - Delete reservation

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcryptjs** for password hashing
- **express-async-handler** for error handling

### Frontend
- **React** with Vite
- **React Router** for navigation
- **Framer Motion** for animations
- **Tailwind CSS** for styling
- **JWT Decode** for token handling

## 📝 Usage Guide

### First Time Setup

1. Start MongoDB (via Docker or locally)
2. Run the admin seed script: `npm run seed-admin`
3. Start the backend and frontend servers
4. Navigate to http://localhost:5173/admin/login
5. Login with default credentials
6. Start managing your car rental business!

### Managing Users

1. Go to Admin Dashboard
2. Click "Manage Users"
3. View all users in a table
4. Click "Edit" to modify user details
5. Toggle admin status with the checkbox
6. Click "Delete" to remove a user

### Managing Cars

1. Go to Admin Dashboard
2. Click "Manage Cars"
3. View all cars in a grid
4. Click "Add New Car" to add a car
5. Click "Edit" on any car to modify details
6. Click "Delete" to remove a car

### Managing Reservations

1. Go to Admin Dashboard
2. Click "Manage Reservations"
3. View all reservations with customer and car details
4. Click "Edit" to modify reservation details
5. Click "Delete" to cancel a reservation

## 🎯 Key Features Explained

### Inline Editing
All management pages support inline editing - click "Edit" and the row/card transforms into an editable form. No need for separate edit pages!

### Real-time Updates
After any CRUD operation, the data is automatically refreshed to show the latest state.

### Responsive Design
The admin panel works beautifully on desktop, tablet, and mobile devices.

### Error Handling
All API calls include proper error handling with user-friendly messages.

### Authentication Flow
- Login redirects to dashboard if successful
- Invalid credentials show error message
- Non-admin users are denied access
- Token is stored in localStorage
- Expired/invalid tokens redirect to login

## 🔒 Security Best Practices

1. **Change Default Password**: Always change the default admin password
2. **Use Strong Passwords**: Enforce strong password policies
3. **HTTPS in Production**: Use HTTPS for all admin traffic
4. **Regular Backups**: Backup your MongoDB database regularly
5. **Update Dependencies**: Keep all packages up to date
6. **Environment Variables**: Never commit .env files

## 🐛 Troubleshooting

### "Failed to fetch" errors
- Ensure backend is running on port 8000
- Check MongoDB connection
- Verify CORS is enabled

### "Access denied" errors
- Make sure you're logged in as an admin
- Check if the user has `isAdmin: true`
- Verify JWT token is valid

### MongoDB connection issues
- Ensure MongoDB is running
- Check MONGO_URI in .env
- Verify network connectivity

## 📄 License

This project is part of the Car Rental application.

## 👨‍💻 Author

Created with ❤️ for efficient car rental management

---

**Happy Managing! 🚗✨**
