const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../models/User');
const config = require('../config/config');

// Generate JWT Token
const generateToken = (userId) => {
  return jwt.sign({ user: { id: userId } }, config.jwtSecret, {
    expiresIn: '24h'
  });
};

// @route   POST /api/users/register
// @desc    Register user
// @access  Public
exports.register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, email, password } = req.body;

    // Check if user exists
    let user = await User.findOne({ $or: [{ email }, { username }] });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create new user
    user = new User({
      username,
      email,
      password
    });

    await user.save();

    // Generate token
    const token = generateToken(user._id);
    res.status(201).json({ token });
  } catch (err) {
    next(err);
  }
};

// @route   POST /api/users/login
// @desc    Login user & get token
// @access  Public
exports.login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = generateToken(user._id);
    res.json({ token });
  } catch (err) {
    next(err);
  }
};
const { validationResult } = require('express-validator');
const Recipe = require('../models/Recipe');

// @route   POST /api/recipes
// @desc    Create a recipe
// @access  Private
exports.createRecipe = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, ingredients, instructions, prepTime } = req.body;

    const recipe = new Recipe({
      title,
      ingredients,
      instructions,
      prepTime: prepTime || 0,
      author: req.user.id // From auth middleware
    });

    await recipe.save();
    res.status(201).json(recipe);
  } catch (err) {
    next(err);
  }
};

// @route   GET /api/recipes
// @desc    Get all user's recipes
// @access  Private
exports.getRecipes = async (req, res, next) => {
  try {
    const recipes = await Recipe.find({ author: req.user.id }).sort({ createdAt: -1 });
    res.json(recipes);
  } catch (err) {
    next(err);
  }
};

// @route   PUT /api/recipes/:id
// @desc    Update recipe
// @access  Private
exports.updateRecipe = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, ingredients, instructions, prepTime } = req.body;

    // Find recipe
    let recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    // Check ownership
    if (recipe.author.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Update recipe
    recipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      { $set: { title, ingredients, instructions, prepTime } },
      { new: true, runValidators: true }
    );

    res.json(recipe);
  } catch (err) {
    next(err);
  }
};

// @route   DELETE /api/recipes/:id
// @desc    Delete recipe
// @access  Private
exports.deleteRecipe = async (req, res, next) => {
  try {
    // Find recipe
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    // Check ownership
    if (recipe.author.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await recipe.remove();
    res.json({ message: 'Recipe removed' });
  } catch (err) {
    next(err);
  }
};