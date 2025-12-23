# 🚀 Quick Start Guide - Car Rental Admin Panel

## 📋 Prerequisites Check

Before starting, make sure you have:

- [ ] **Node.js** installed (v14 or higher)
  - Check: Open terminal and run `node --version`
  - Download: https://nodejs.org/

- [ ] **MongoDB** installed and running
  - Check: Run `mongosh` or `mongo` in terminal
  - Download: https://www.mongodb.com/try/download/community

## 🎯 3-Step Setup

### Step 1: Install Dependencies

Open terminal in the project root directory:

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies  
cd ../frontend
npm install
cd ..
```

### Step 2: Create Admin User

```bash
cd backend
npm run seed-admin
```

You should see:
```
✅ Admin user created successfully!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📧 Email: admin@carrental.com
🔑 Password: admin123456
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### Step 3: Start the Application

**Option A: Use the automated script (Windows)**
```bash
# Just double-click or run:
start_admin_panel.bat
```

**Option B: Manual start**

Open TWO terminal windows:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Wait for: `Server is running in development mode on port 8000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Wait for: `Local: http://localhost:5173/`

## 🌐 Access the Admin Panel

1. Open your browser
2. Go to: **http://localhost:5173/admin/login**
3. Login with:
   - **Email**: `admin@carrental.com`
   - **Password**: `admin123456`

## 🎨 What You'll See

### 1. Admin Login Page
- Beautiful purple gradient background
- Glassmorphism login card
- Lock icon
- Email and password fields
- Smooth animations

### 2. Admin Dashboard
After login, you'll see:
- **3 Stat Cards**: Total Users, Cars, Reservations
- **3 Action Buttons**: Manage Users, Cars, Reservations
- **Recent Reservations Table**: Latest 5 bookings
- All with beautiful animations and hover effects

### 3. User Management (`/admin/users`)
- Table with all users
- Columns: Username, Family Name, Email, Phone, Admin Status
- Actions: Edit (inline), Delete
- Toggle admin status with checkbox

### 4. Car Management (`/admin/cars`)
- Grid layout with car cards
- Each card shows: Image, Name, Type, Price
- Actions: Edit (inline), Delete
- "Add New Car" button

### 5. Reservation Management (`/admin/reservations`)
- Table with all reservations
- Columns: Customer, Email, Car (with image), Pickup Date, Return Date
- Actions: Edit (inline), Delete

## ✅ Verification

Test each feature:

1. **Dashboard**
   - [ ] Stats showing correct numbers
   - [ ] Recent reservations displaying
   - [ ] Navigation buttons working

2. **Users**
   - [ ] Can view all users
   - [ ] Can edit user details
   - [ ] Can toggle admin status
   - [ ] Can delete users

3. **Cars**
   - [ ] Can view all cars
   - [ ] Can edit car details
   - [ ] Can delete cars
   - [ ] Can add new cars

4. **Reservations**
   - [ ] Can view all reservations
   - [ ] Can edit reservation details
   - [ ] Can delete reservations

## 🎯 Common Tasks

### Add a New Car
1. From dashboard, click "Manage Cars"
2. Click "Add New Car" button
3. Fill in: Name, Type, Price, Image
4. Click "Add Car"

### Make a User Admin
1. From dashboard, click "Manage Users"
2. Find the user
3. Click "Edit"
4. Check the "Admin" checkbox
5. Click "Save"

### View Reservation Details
1. From dashboard, click "Manage Reservations"
2. See all bookings with car images
3. Edit dates if needed
4. Delete to cancel

## 🔧 Troubleshooting

### "Failed to fetch" error
**Problem**: Backend not running or wrong URL

**Solution**:
1. Check backend terminal - should show "Server is running"
2. Verify URL is http://localhost:8000
3. Check backend/.env has correct PORT

### "Access denied" error
**Problem**: Not logged in as admin

**Solution**:
1. Logout and login again
2. Check user has `isAdmin: true` in database
3. Run seed-admin script again

### MongoDB connection error
**Problem**: MongoDB not running

**Solution**:
```bash
# Windows - Start MongoDB service
net start MongoDB

# Or check if running
sc query MongoDB
```

### Port already in use
**Problem**: Port 8000 or 5173 in use

**Solution**:
```bash
# Find and kill process on port 8000
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Or change port in backend/.env
PORT=8001
```

## 📱 Mobile Access

The admin panel is fully responsive! Access from:
- Desktop computer
- Laptop
- Tablet
- Mobile phone

Just use the same URL: http://localhost:5173/admin/login

## 🔒 Security Tips

1. **Change Default Password**
   - After first login, create a new admin with strong password
   - Delete the default admin

2. **Keep JWT_SECRET Secure**
   - Never commit .env file
   - Use strong random string in production

3. **Use HTTPS in Production**
   - Never use HTTP for admin panel in production
   - Set up SSL certificate

4. **Regular Backups**
   - Backup MongoDB database regularly
   - Export important data

## 📚 Additional Resources

- **Full Documentation**: See `ADMIN_PANEL_README.md`
- **Manual Setup**: See `MANUAL_SETUP.md`
- **Implementation Details**: See `IMPLEMENTATION_SUMMARY.md`

## 🎉 You're All Set!

Your admin panel is ready to use. Start managing your car rental business with style!

### Quick Links
- **Admin Login**: http://localhost:5173/admin/login
- **Dashboard**: http://localhost:5173/admin/dashboard
- **User Portal**: http://localhost:5173

### Default Credentials
```
Email: admin@carrental.com
Password: admin123456
```

**Remember to change this password!**

---

**Need Help?** Check the documentation files or review the code comments.

**Happy Managing! 🚗✨**
