# MongoDB Atlas Setup (Cloud Database)

If you prefer not to install MongoDB locally, you can use MongoDB Atlas (free cloud database).

## Steps:

### 1. Create Free Account
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up with email or Google
3. Choose the FREE tier (M0)

### 2. Create a Cluster
1. Choose a cloud provider (AWS recommended)
2. Choose a region close to you
3. Click "Create Cluster" (takes 3-5 minutes)

### 3. Create Database User
1. Click "Database Access" in left menu
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Username: `admin`
5. Password: Create a strong password (save it!)
6. Database User Privileges: "Atlas admin"
7. Click "Add User"

### 4. Whitelist Your IP
1. Click "Network Access" in left menu
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Click "Confirm"

### 5. Get Connection String
1. Click "Database" in left menu
2. Click "Connect" on your cluster
3. Click "Connect your application"
4. Copy the connection string (looks like):
   ```
   mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### 6. Update Your .env File

Open `backend/.env` and replace the MONGO_URI:

```env
PORT=8000
MONGO_URI=mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/location?retryWrites=true&w=majority
JWT_SECRET=supersecretkey123
NODE_ENV=development
```

**Important:** Replace:
- `YOUR_PASSWORD` with your actual password
- `cluster0.xxxxx` with your actual cluster URL
- Add `/location` before the `?` to specify the database name

### 7. Test Connection

```bash
cd backend
npm run seed-admin
```

If you see "✅ Admin user created successfully!" - you're all set!

### 8. Start the Application

```bash
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm run dev
```

## Advantages of MongoDB Atlas:
- ✅ No local installation needed
- ✅ Automatic backups
- ✅ Free tier (512 MB storage)
- ✅ Access from anywhere
- ✅ Built-in monitoring

## Example .env with Atlas:

```env
PORT=8000
MONGO_URI=mongodb+srv://admin:MyPassword123@cluster0.abc123.mongodb.net/location?retryWrites=true&w=majority
JWT_SECRET=supersecretkey123
NODE_ENV=development
```

---

**After setup, run the admin panel normally!**
