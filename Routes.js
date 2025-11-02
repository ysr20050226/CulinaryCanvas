const express = require('express');
const { check } = require('express-validator');
const { register, login } = require('../controllers/userController');

const router = express.Router();

// Register user
router.post(
  '/register',
  [
    check('username', 'Username is required').not().isEmpty(),
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password must be at least 6 characters').isLength({ min: 6 })
  ],
  register
);

// Login user
router.post(
  '/login',
  [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password is required').exists()
  ],
  login
);

module.exports = router;
const express = require('express');
const { check } = require('express-validator');
const {
  createRecipe,
  getRecipes,
  updateRecipe,
  deleteRecipe
} = require('../controllers/recipeController');
const auth = require('../middleware/auth');

const router = express.Router();

// Protect all routes
router.use(auth);

// Create recipe
router.post(
  '/',
  [
    check('title', 'Title is required').not().isEmpty(),
    check('ingredients', 'Ingredients are required').isArray({ min: 1 }),
    check('instructions', 'Instructions are required').not().isEmpty()
  ],
  createRecipe
);

// Get all user recipes
router.get('/', getRecipes);

// Update recipe
router.put(
  '/:id',
  [
    check('title', 'Title is required').optional().not().isEmpty(),
    check('ingredients', 'Ingredients must be an array').optional().isArray()
  ],
  updateRecipe
);

// Delete recipe
router.delete('/:id', deleteRecipe);

module.exports = router;