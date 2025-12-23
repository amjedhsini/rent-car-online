const asyncHandler = require('express-async-handler');
const { User } = require('../models/User');
const Car = require('../models/CarModel');
const Reservation = require('../models/ReservationModel');
const bcrypt = require('bcryptjs');

/**--------------------------------------------------
 * @desc    Get all users (Admin only)
 * @route   GET /api/admin/users
 * @access  Private/Admin
 ----------------------------------------------------*/
const getAllUsers = asyncHandler(async (req, res) => {
    const users = await User.find({}).select('-password');
    res.status(200).json({ success: true, users });
});

/**--------------------------------------------------
 * @desc    Get single user (Admin only)
 * @route   GET /api/admin/users/:id
 * @access  Private/Admin
 ----------------------------------------------------*/
const getUserById = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ success: true, user });
});

/**--------------------------------------------------
 * @desc    Create user (Admin only)
 * @route   POST /api/admin/users
 * @access  Private/Admin
 ----------------------------------------------------*/
const createUser = asyncHandler(async (req, res) => {
    const { username, familyName, phone, email, password, isAdmin } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
        return res.status(400).json({ message: 'User with this email already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
        username,
        familyName,
        phone,
        email,
        password: hashedPassword,
        isAdmin: isAdmin || false,
    });

    res.status(201).json({
        success: true,
        message: 'User created successfully',
        user: {
            _id: user._id,
            username: user.username,
            familyName: user.familyName,
            phone: user.phone,
            email: user.email,
            isAdmin: user.isAdmin,
        },
    });
});

/**--------------------------------------------------
 * @desc    Update user (Admin only)
 * @route   PUT /api/admin/users/:id
 * @access  Private/Admin
 ----------------------------------------------------*/
const updateUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    const { username, familyName, phone, email, isAdmin } = req.body;

    user.username = username || user.username;
    user.familyName = familyName || user.familyName;
    user.phone = phone || user.phone;
    user.email = email || user.email;

    if (typeof isAdmin !== 'undefined') {
        user.isAdmin = isAdmin;
    }

    const updatedUser = await user.save();

    res.status(200).json({
        success: true,
        message: 'User updated successfully',
        user: {
            _id: updatedUser._id,
            username: updatedUser.username,
            familyName: updatedUser.familyName,
            phone: updatedUser.phone,
            email: updatedUser.email,
            isAdmin: updatedUser.isAdmin,
        },
    });
});

/**--------------------------------------------------
 * @desc    Delete user (Admin only)
 * @route   DELETE /api/admin/users/:id
 * @access  Private/Admin
 ----------------------------------------------------*/
const deleteUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({
        success: true,
        message: 'User deleted successfully',
    });
});

/**--------------------------------------------------
 * @desc    Get all cars (Admin only)
 * @route   GET /api/admin/cars
 * @access  Private/Admin
 ----------------------------------------------------*/
const getAllCars = asyncHandler(async (req, res) => {
    const cars = await Car.find({});
    res.status(200).json({ success: true, cars });
});

/**--------------------------------------------------
 * @desc    Update car (Admin only)
 * @route   PUT /api/admin/cars/:id
 * @access  Private/Admin
 ----------------------------------------------------*/
const updateCar = asyncHandler(async (req, res) => {
    const car = await Car.findById(req.params.id);

    if (!car) {
        return res.status(404).json({ message: 'Car not found' });
    }

    const { name, type, price, image } = req.body;

    car.name = name || car.name;
    car.type = type || car.type;
    car.price = price || car.price;
    car.image = image || car.image;

    const updatedCar = await car.save();

    res.status(200).json({
        success: true,
        message: 'Car updated successfully',
        car: updatedCar,
    });
});

/**--------------------------------------------------
 * @desc    Delete car (Admin only)
 * @route   DELETE /api/admin/cars/:id
 * @access  Private/Admin
 ----------------------------------------------------*/
const deleteCar = asyncHandler(async (req, res) => {
    const car = await Car.findById(req.params.id);

    if (!car) {
        return res.status(404).json({ message: 'Car not found' });
    }

    await Car.findByIdAndDelete(req.params.id);

    res.status(200).json({
        success: true,
        message: 'Car deleted successfully',
    });
});

/**--------------------------------------------------
 * @desc    Get all reservations (Admin only)
 * @route   GET /api/admin/reservations
 * @access  Private/Admin
 ----------------------------------------------------*/
const getAllReservations = asyncHandler(async (req, res) => {
    const reservations = await Reservation.find({})
        .populate('car', 'name type price image')
        .populate('userId', 'username email phone');

    res.status(200).json({ success: true, reservations });
});

/**--------------------------------------------------
 * @desc    Update reservation (Admin only)
 * @route   PUT /api/admin/reservations/:id
 * @access  Private/Admin
 ----------------------------------------------------*/
const updateReservation = asyncHandler(async (req, res) => {
    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
        return res.status(404).json({ message: 'Reservation not found' });
    }

    const { fullName, email, pickupDate, returnDate } = req.body;

    reservation.fullName = fullName || reservation.fullName;
    reservation.email = email || reservation.email;
    reservation.pickupDate = pickupDate || reservation.pickupDate;
    reservation.returnDate = returnDate || reservation.returnDate;

    const updatedReservation = await reservation.save();

    res.status(200).json({
        success: true,
        message: 'Reservation updated successfully',
        reservation: updatedReservation,
    });
});

/**--------------------------------------------------
 * @desc    Delete reservation (Admin only)
 * @route   DELETE /api/admin/reservations/:id
 * @access  Private/Admin
 ----------------------------------------------------*/
const deleteReservation = asyncHandler(async (req, res) => {
    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
        return res.status(404).json({ message: 'Reservation not found' });
    }

    await Reservation.findByIdAndDelete(req.params.id);

    res.status(200).json({
        success: true,
        message: 'Reservation deleted successfully',
    });
});

/**--------------------------------------------------
 * @desc    Get dashboard stats (Admin only)
 * @route   GET /api/admin/stats
 * @access  Private/Admin
 ----------------------------------------------------*/
const getDashboardStats = asyncHandler(async (req, res) => {
    const totalUsers = await User.countDocuments();
    const totalCars = await Car.countDocuments();
    const totalReservations = await Reservation.countDocuments();

    const recentReservations = await Reservation.find({})
        .populate('car', 'name type')
        .populate('userId', 'username email')
        .sort({ createdAt: -1 })
        .limit(5);

    res.status(200).json({
        success: true,
        stats: {
            totalUsers,
            totalCars,
            totalReservations,
            recentReservations,
        },
    });
});

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    getAllCars,
    updateCar,
    deleteCar,
    getAllReservations,
    updateReservation,
    deleteReservation,
    getDashboardStats,
};
