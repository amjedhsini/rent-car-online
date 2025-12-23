const express = require('express');
const router = express.Router();
const { verifyAdmin } = require('../middleware/authMiddleware');
const {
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
} = require('../controllers/adminControllers');

// Dashboard stats
router.get('/stats', verifyAdmin, getDashboardStats);

// User routes
router.get('/users', verifyAdmin, getAllUsers);
router.post('/users', verifyAdmin, createUser);
router.get('/users/:id', verifyAdmin, getUserById);
router.put('/users/:id', verifyAdmin, updateUser);
router.delete('/users/:id', verifyAdmin, deleteUser);

// Car routes
router.get('/cars', verifyAdmin, getAllCars);
router.put('/cars/:id', verifyAdmin, updateCar);
router.delete('/cars/:id', verifyAdmin, deleteCar);

// Reservation routes
router.get('/reservations', verifyAdmin, getAllReservations);
router.put('/reservations/:id', verifyAdmin, updateReservation);
router.delete('/reservations/:id', verifyAdmin, deleteReservation);

module.exports = router;
