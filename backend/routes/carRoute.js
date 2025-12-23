// routes/carRoutes.js
const express = require('express');
const router = express.Router();
const Car = require('../models/CarModel');
const cloudinary = require('../config/cloudinary');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' }); // Temporary file storage for multer




////recherche
router.get('/search', async (req, res) => {
  try {
    const q = req.query.q || '';
    const cars = await Car.find({
      name: { $regex: q, $options: 'i' }, // case-insensitive partial match
    });
    res.json(cars);
  } catch (err) {
    console.error('Search error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});


//fetch all cars
router.get('/', async (req, res) => {
  try {
    const { type } = req.query;
    const filter = type ? { type: type } : {}; // 'category' is your DB field
    const cars = await Car.find(filter);
    res.json(cars);
  } catch (err) {
    console.error('Error fetching cars:', err);
    res.status(500).json({ error: 'Server error' });
  }
});
// GET a car by its ID
router.get('/:id', async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ error: 'Car not found' });
    res.json(car);
  } catch (err) {
    console.error('Error fetching car by ID:', err);
    res.status(500).json({ error: 'Server error' });
  }
});
//add car to DB (simple version - no file upload)
router.post('/simple', async (req, res) => {
  try {
    const { name, type, price, image } = req.body;

    // Validate required fields
    if (!name || !type || !price) {
      return res.status(400).json({
        error: "Missing required fields",
        details: "Name, type, and price are required"
      });
    }

    const newCar = await Car.create({
      name,
      type,
      price: Number(price),
      image: image || 'https://via.placeholder.com/400x300?text=Car+Image'
    });

    console.log('✅ Car created successfully:', newCar);
    res.status(201).json({ message: "Car created successfully", car: newCar });
  } catch (error) {
    console.error('❌ Error creating car:', error);
    res.status(500).json({
      error: "Failed to create car",
      details: error.message
    });
  }
});

//add car to DB (with file upload)
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, type, price } = req.body;
    let imageUrl = '/images/default-car.jpg'; // Default image

    // Try to upload to Cloudinary if configured
    if (req.file) {
      try {
        // Check if Cloudinary is configured
        if (process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
          const result = await cloudinary.uploader.upload(req.file.path, {
            folder: 'car_images',
            use_filename: true,
            unique_filename: false
          });
          imageUrl = result.secure_url;
        } else {
          // Use local file path if Cloudinary not configured
          imageUrl = `/uploads/${req.file.filename}`;
        }
      } catch (uploadError) {
        console.error('Image upload error:', uploadError);
        // Continue with default image if upload fails
        console.log('Using default image due to upload error');
      }
    }

    const newCar = await Car.create({
      name,
      type,
      price: Number(price),
      image: imageUrl
    });

    console.log('✅ Car created successfully:', newCar);
    res.status(201).json({ message: "Car created successfully", car: newCar });
  } catch (error) {
    console.error('❌ Error creating car:', error);
    res.status(500).json({
      error: "Failed to create car",
      details: error.message
    });
  }
});

module.exports = router;
