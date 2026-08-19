import asyncHandler from 'express-async-handler';
import Task from '../models/Task.js';
import { sendEmail, taskCreatedTemplate } from '../services/emailService.js';

// @desc    Get all tasks for logged in user (supports search / filter / sort / pagination)
// @route   GET /api/tasks
// @access  Private
export const getTasks = asyncHandler(async (req, res) => {
  const { search, priority, status, category, dueDate, sortBy, page = 1, limit = 50 } = req.query;

  const query = { user: req.user._id };

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { category: { $regex: search, $options: 'i' } },
    ];
  }

  if (priority) query.priority = priority;
  if (status) query.status = status;
  if (category) query.category = category;

  if (dueDate) {
    const start = new Date(dueDate);
    start.setHours(0, 0, 0, 0);
    const end = new Date(dueDate);
    end.setHours(23, 59, 59, 999);
    query.dueDate = { $gte: start, $lte: end };
  }

  let sort = { createdAt: -1 };
  if (sortBy === 'dueDate') sort = { dueDate: 1 };
  if (sortBy === 'priority') sort = { priority: 1 };
  if (sortBy === 'recent') sort = { createdAt: -1 };

  const pageNum = Math.max(parseInt(page, 10), 1);
  const limitNum = Math.min(parseInt(limit, 10) || 50, 200);

  const [tasks, total] = await Promise.all([
    Task.find(query)
      .sort(sort)
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    Task.countDocuments(query),
  ]);

  res.json({
    success: true,
    count: tasks.length,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum),
    data: tasks,
  });
});

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private
export const getTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }
  res.json({ success: true, data: task });
});

// @desc    Create task
// @route   POST /api/tasks
// @access  Private
export const createTask = asyncHandler(async (req, res) => {
  const { title, description, category, priority, status, dueDate } = req.body;

  if (!title) {
    res.status(400);
    throw new Error('Task title is required');
  }

  const task = await Task.create({
    user: req.user._id,
    title,
    description,
    category,
    priority,
    status,
    dueDate,
  });

  // Send task creation email notification asynchronously
  if (req.user && req.user.email) {
    sendEmail({
      to: req.user.email,
      subject: `New Task Created: ${task.title}`,
      html: taskCreatedTemplate(req.user.name || 'TaskFlow User', task),
    }).catch((err) => {
      console.error(`[Task] Failed to send task creation email to ${req.user.email}:`, err.message);
    });
  }

  res.status(201).json({ success: true, data: task });
});

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private
export const updateTask = asyncHandler(async (req, res) => {
  let task = await Task.findOne({ _id: req.params.id, user: req.user._id });

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  const allowedFields = ['title', 'description', 'category', 'priority', 'status', 'dueDate'];
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) task[field] = req.body[field];
  });

  if (req.body.status && req.body.status !== 'Completed') {
    task.reminderSent = task.reminderSent; // no-op, kept explicit for clarity
  }

  await task.save();
  res.json({ success: true, data: task });
});

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }
  await task.deleteOne();
  res.json({ success: true, data: { id: req.params.id } });
});

// @desc    Get dashboard stats
// @route   GET /api/tasks/stats/dashboard
// @access  Private
export const getDashboardStats = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const now = new Date();
  const todayStart = new Date(now);
  todayStart.setHours(0, 0, 0, 0);
  const todayEnd = new Date(now);
  todayEnd.setHours(23, 59, 59, 999);

  const weekStart = new Date(now);
  weekStart.setDate(weekStart.getDate() - weekStart.getDay());
  weekStart.setHours(0, 0, 0, 0);

  const [total, completed, pending, overdue, dueToday, weeklyCompleted] = await Promise.all([
    Task.countDocuments({ user: userId }),
    Task.countDocuments({ user: userId, status: 'Completed' }),
    Task.countDocuments({ user: userId, status: { $ne: 'Completed' } }),
    Task.countDocuments({
      user: userId,
      status: { $ne: 'Completed' },
      dueDate: { $lt: todayStart },
    }),
    Task.countDocuments({
      user: userId,
      dueDate: { $gte: todayStart, $lte: todayEnd },
    }),
    Task.countDocuments({
      user: userId,
      status: 'Completed',
      completedAt: { $gte: weekStart },
    }),
  ]);

  const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  const productivityScore = Math.min(
    100,
    Math.round(completionPercentage * 0.7 + Math.min(weeklyCompleted * 5, 30))
  );

  const categoryStats = await Task.aggregate([
    { $match: { user: userId } },
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
  ]);

  const priorityStats = await Task.aggregate([
    { $match: { user: userId } },
    { $group: { _id: '$priority', count: { $sum: 1 } } },
  ]);

  const weeklyTrend = await Task.aggregate([
    {
      $match: {
        user: userId,
        status: 'Completed',
        completedAt: { $gte: weekStart },
      },
    },
    {
      $group: {
        _id: { $dayOfWeek: '$completedAt' },
        count: { $sum: 1 },
      },
    },
  ]);

  res.json({
    success: true,
    data: {
      total,
      completed,
      pending,
      overdue,
      dueToday,
      weeklyCompleted,
      completionPercentage,
      productivityScore,
      categoryStats,
      priorityStats,
      weeklyTrend,
    },
  });
});
