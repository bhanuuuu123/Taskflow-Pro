import asyncHandler from 'express-async-handler';
import Task from '../models/Task.js';

const buildRange = (period) => {
  const end = new Date();
  const start = new Date();
  if (period === 'monthly') {
    start.setDate(1);
    start.setHours(0, 0, 0, 0);
  } else {
    // weekly - last 7 days
    start.setDate(start.getDate() - 6);
    start.setHours(0, 0, 0, 0);
  }
  return { start, end };
};

// @desc    Generate weekly or monthly report
// @route   GET /api/reports?period=weekly|monthly
// @access  Private
export const getReport = asyncHandler(async (req, res) => {
  const period = req.query.period === 'monthly' ? 'monthly' : 'weekly';
  const { start, end } = buildRange(period);
  const userId = req.user._id;

  const [tasksInRange, totalInRange, completedInRange] = await Promise.all([
    Task.find({ user: userId, createdAt: { $gte: start, $lte: end } }),
    Task.countDocuments({ user: userId, createdAt: { $gte: start, $lte: end } }),
    Task.countDocuments({
      user: userId,
      status: 'Completed',
      completedAt: { $gte: start, $lte: end },
    }),
  ]);

  const completionPercentage =
    totalInRange > 0 ? Math.round((completedInRange / totalInRange) * 100) : 0;

  const categoryStats = await Task.aggregate([
    { $match: { user: userId, createdAt: { $gte: start, $lte: end } } },
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
  ]);

  const priorityStats = await Task.aggregate([
    { $match: { user: userId, createdAt: { $gte: start, $lte: end } } },
    { $group: { _id: '$priority', count: { $sum: 1 } } },
  ]);

  const statusStats = await Task.aggregate([
    { $match: { user: userId, createdAt: { $gte: start, $lte: end } } },
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);

  res.json({
    success: true,
    data: {
      period,
      range: { start, end },
      totalInRange,
      completedInRange,
      completionPercentage,
      categoryStats,
      priorityStats,
      statusStats,
      taskCount: tasksInRange.length,
    },
  });
});
