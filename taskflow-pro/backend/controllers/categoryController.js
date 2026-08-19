import asyncHandler from 'express-async-handler';
import Category from '../models/Category.js';

// @desc    Get all categories for user
// @route   GET /api/categories
// @access  Private
export const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({ user: req.user._id }).sort({ createdAt: 1 });
  res.json({ success: true, data: categories });
});

// @desc    Create custom category
// @route   POST /api/categories
// @access  Private
export const createCategory = asyncHandler(async (req, res) => {
  const { name, color } = req.body;

  if (!name) {
    res.status(400);
    throw new Error('Category name is required');
  }

  const exists = await Category.findOne({ user: req.user._id, name });
  if (exists) {
    res.status(400);
    throw new Error('Category already exists');
  }

  const category = await Category.create({ user: req.user._id, name, color });
  res.status(201).json({ success: true, data: category });
});

// @desc    Delete category
// @route   DELETE /api/categories/:id
// @access  Private
export const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findOne({ _id: req.params.id, user: req.user._id });
  if (!category) {
    res.status(404);
    throw new Error('Category not found');
  }
  if (category.isDefault) {
    res.status(400);
    throw new Error('Default categories cannot be deleted');
  }
  await category.deleteOne();
  res.json({ success: true, data: { id: req.params.id } });
});
