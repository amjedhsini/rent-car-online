# Manual Setup Guide (Without Docker)

If you don't have Docker installed, follow these steps to run the application manually:

## Prerequisites

1. **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
2. **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)

## Setup Steps

### 1. Install MongoDB

Download and install MongoDB Community Edition from the official website.

**Windows:**
- Download the MSI installer
- Run the installer
- MongoDB will start automatically as a Windows service
- Default connection: `mongodb://127.0.0.1:27017`

**Verify MongoDB is running:**
```bash
# Open a new terminal and run:
mongosh
# or
mongo
```

### 2. Setup Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (if not exists)
# Copy .env.example to .env
copy .env.example .env

# Create admin user
npm run seed-admin

# Start backend server
npm run dev
```

The backend should now be running on http://localhost:8000

### 3. Setup Frontend

Open a **NEW** terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start frontend development server
npm run dev
```

The frontend should now be running on http://localhost:5173

## Access the Application

### User Portal
- URL: http://localhost:5173
- Register a new account or login

### Admin Panel
- URL: http://localhost:5173/admin/login
- Email: `admin@carrental.com`
- Password: `admin123456`

⚠️ **IMPORTANT**: Change the default admin password after first login!

## Troubleshooting

### MongoDB Connection Issues

**Error: "MongoDB connection failed"**

1. Check if MongoDB is running:
   ```bash
   # Windows - Check if MongoDB service is running
   sc query MongoDB
   
   # Or check Task Manager for "mongod.exe"
   ```

2. Start MongoDB manually if needed:
   ```bash
   # Windows
   net start MongoDB
   
   # Or run mongod directly
   "C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe" --dbpath="C:\data\db"
   ```

3. Verify connection string in `backend/.env`:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/location
   ```

### Port Already in Use

**Error: "Port 8000 is already in use"**

1. Find and kill the process:
   ```bash
   # Windows
   netstat -ano | findstr :8000
   taskkill /PID <PID> /F
   ```

2. Or change the port in `backend/.env`:
   ```env
   PORT=8001
   ```

**Error: "Port 5173 is already in use"**

The frontend will automatically try the next available port (5174, 5175, etc.)

### Dependencies Issues

**Error: "Module not found"**

```bash
# Delete node_modules and reinstall
cd backend
rmdir /s /q node_modules
npm install

cd ../frontend
rmdir /s /q node_modules
npm install
```

## Development Workflow

### Running Both Servers

You'll need **TWO** terminal windows:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Stopping the Servers

Press `Ctrl + C` in each terminal window to stop the servers.

## Database Management

### View Database Contents

```bash
# Connect to MongoDB
mongosh

# Switch to the database
use location

# View collections
show collections

# View users
db.users.find().pretty()

# View cars
db.cars.find().pretty()

# View reservations
db.reservations.find().pretty()
```

### Reset Database

```bash
# Connect to MongoDB
mongosh

# Drop the database
use location
db.dropDatabase()

# Re-run the admin seed script
cd backend
npm run seed-admin
```

## Next Steps

1. ✅ Start MongoDB
2. ✅ Install backend dependencies
3. ✅ Create admin user
4. ✅ Start backend server
5. ✅ Install frontend dependencies
6. ✅ Start frontend server
7. ✅ Access admin panel at http://localhost:5173/admin/login
8. ✅ Login with default credentials
9. ✅ Start managing your car rental business!

## Production Deployment

For production deployment:

1. Set `NODE_ENV=production` in backend/.env
2. Build the frontend: `npm run build` in frontend directory
3. Use a process manager like PM2 for the backend
4. Set up a reverse proxy (Nginx/Apache)
5. Use a production MongoDB instance (MongoDB Atlas recommended)
6. Enable HTTPS
7. Change all default passwords
8. Set strong JWT_SECRET

---

**Need help?** Check the main README.md or ADMIN_PANEL_README.md for more information.
