# 🚗 Car Rental Application - Quick Reference

## 🚀 ONE-CLICK START

### **Just double-click this file:**
```
start_app.bat
```

**That's it!** Everything will be set up automatically:
- ✅ Installs all dependencies (first time only)
- ✅ Creates admin user (first time only)
- ✅ Starts backend server
- ✅ Starts frontend server
- ✅ Opens admin panel in browser

---

## 🎯 Available Scripts

### **`start_app.bat`** ⭐ THE ONLY ONE YOU NEED
**One-click complete setup and start**
- Installs dependencies if needed
- Creates admin user
- Starts both servers
- Opens browser automatically
- **Use this to start everything**

### **`stop_app.bat`**
**Stop all running servers**
- Stops backend and frontend
- Closes all Node.js processes
- **Use this to stop everything**

---

## 🌐 Access Points

After running `start_app.bat`:

| Service | URL | Description |
|---------|-----|-------------|
| **User Portal** | http://localhost:5173 | Main website for customers |
| **Login Page** | http://localhost:5173/login | Unified login (auto-redirects admins) |
| **Admin Dashboard** | http://localhost:5173/admin/dashboard | Admin management panel |
| **Backend API** | http://localhost:8000 | REST API server |

---

## 🔐 Login Information

**Admin Users:**
```
Email:    admin@carrental.com
Password: admin123456
```
Login at http://localhost:5173/login and you'll be automatically redirected to the admin dashboard!

**Regular Users:**
Sign up at http://localhost:5173/signup or use your existing account.

**⚠️ IMPORTANT:** Change the default admin password after first login!

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| **QUICK_START.md** | 3-step setup guide |
| **ADMIN_PANEL_README.md** | Complete admin features |
| **MANUAL_SETUP.md** | Manual setup without Docker |
| **MONGODB_ATLAS_SETUP.md** | Cloud database setup |
| **IMPLEMENTATION_SUMMARY.md** | Technical details |
| **ARCHITECTURE.md** | System design |

---

## 🔧 Common Tasks

### Start the Application
```bash
# Just double-click:
start_app.bat
```

### Stop the Application
```bash
# Double-click:
stop_app.bat
```

### Reset Admin User
```bash
cd backend
npm run seed-admin
```

### View Database
```bash
# Connect to MongoDB
mongosh
use location
db.users.find().pretty()
```

---

## 🐛 Troubleshooting

### MongoDB Not Running
**Option 1:** Install MongoDB locally
- Download: https://www.mongodb.com/try/download/community
- Run installer
- Start service: `net start MongoDB`

**Option 2:** Use MongoDB Atlas (Cloud - Free)
- See: `MONGODB_ATLAS_SETUP.md`
- No installation needed
- 5-minute setup

### Port Already in Use
```bash
# Kill process on port 8000
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Or just run:
stop_app.bat
```

### Dependencies Issues
```bash
# Delete and reinstall
cd backend
rmdir /s /q node_modules
npm install

cd ../frontend
rmdir /s /q node_modules
npm install
```

---

## 📁 Project Structure

```
car-rental--main/
│
├── start_app.bat          ⭐ ONE-CLICK START
├── stop_app.bat           🛑 STOP SERVERS
│
├── backend/               🔧 Node.js API
│   ├── controllers/       - Business logic
│   ├── models/           - Database schemas
│   ├── routes/           - API endpoints
│   └── middleware/       - Auth & validation
│
├── frontend/             🎨 React App
│   └── src/
│       └── components/   - UI components
│
└── Documentation/        📚 Guides
    ├── QUICK_START.md
    ├── ADMIN_PANEL_README.md
    └── ...
```

---

## ✅ Quick Checklist

Before starting:
- [ ] Node.js installed (v14+)
- [ ] MongoDB installed OR MongoDB Atlas setup
- [ ] Internet connection (for first-time dependency install)

To start:
- [ ] Double-click `start_app.bat`
- [ ] Wait for browser to open
- [ ] Login with default credentials
- [ ] Start managing!

To stop:
- [ ] Double-click `stop_app.bat`
- [ ] Or close the server windows

---

## 🎉 That's It!

**Your car rental admin panel is ready to use!**

### Quick Start:
1. Double-click `start_app.bat`
2. Login at http://localhost:5173/admin/login
3. Manage users, cars, and reservations!

### Need Help?
- Check `QUICK_START.md` for detailed setup
- Check `ADMIN_PANEL_README.md` for features
- Check `MANUAL_SETUP.md` for troubleshooting

---

**Happy Managing! 🚗✨**