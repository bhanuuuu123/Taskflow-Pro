import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import Task from '../models/Task.js';

// @desc    Update profile (name, profile image, theme)
// @route   PUT /api/users/profile
// @access  Private
export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  if (req.body.name) user.name = req.body.name;
  if (req.body.theme) user.theme = req.body.theme;
  if (req.file) user.profileImage = `/uploads/${req.file.filename}`;
  else if (req.body.profileImage !== undefined) user.profileImage = req.body.profileImage;

  await user.save();

  res.json({
    success: true,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      profileImage: user.profileImage,
      theme: user.theme,
    },
  });
});

// @desc    Update password
// @route   PUT /api/users/password
// @access  Private
export const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id).select('+password');

  if (!(await user.matchPassword(currentPassword))) {
    res.status(401);
    throw new Error('Current password is incorrect');
  }

  if (!newPassword || newPassword.length < 6) {
    res.status(400);
    throw new Error('New password must be at least 6 characters');
  }

  user.password = newPassword;
  await user.save();

  res.json({ success: true, message: 'Password updated successfully' });
});

// @desc    Get profile summary (joined date, totals, productivity)
// @route   GET /api/users/profile
// @access  Private
export const getProfile = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const [totalTasks, completedTasks] = await Promise.all([
    Task.countDocuments({ user: userId }),
    Task.countDocuments({ user: userId, status: 'Completed' }),
  ]);

  const productivityScore =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  res.json({
    success: true,
    data: {
      _id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      profileImage: req.user.profileImage,
      theme: req.user.theme,
      joinedDate: req.user.createdAt,
      totalTasks,
      completedTasks,
      productivityScore,
    },
  });
});
