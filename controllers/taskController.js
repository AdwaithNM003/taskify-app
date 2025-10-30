const Task = require('../models/taskModel');
const fs = require('fs');
const path = require('path');

const createTask = async (req, res) => {
  const { title, description, status, priority, dueDate } = req.body;
  const attachment = req.file ? req.file.filename : undefined;

  const task = await Task.create({
    title, description, status, priority, dueDate,
    attachment, owner: req.user._id
  });

  res.status(201).json(task);
};

// GET tasks with filtering, sorting, pagination
const getTasks = async (req, res) => {
  const { 
    page = 1, 
    limit = 50,  // Increased limit for better UX
    sortBy = 'createdAt', 
    order = 'desc', 
    status, 
    priority, 
    search 
  } = req.query;

  try {
    const query = { owner: req.user._id };

    // Apply filters
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (search) query.title = { $regex: search, $options: 'i' };

    // Validate sort field to prevent injection
    const allowedSortFields = ['createdAt', 'priority', 'status', 'title'];
    const finalSortBy = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';
    
    const sortOrder = order === 'asc' ? 1 : -1;
    const skip = (Number(page) - 1) * Number(limit);

    const tasks = await Task.find(query)
      .sort({ [finalSortBy]: sortOrder })
      .skip(skip)
      .limit(Number(limit));

    const total = await Task.countDocuments(query);
    res.json({ 
      tasks, 
      page: Number(page), 
      pages: Math.ceil(total / Number(limit)),
      total,
      currentSort: { field: finalSortBy, order: order },
      currentFilters: { status, priority }
    });
  } catch (err) {
    console.error('Error fetching tasks:', err);
    res.status(500).json({ message: 'Failed to fetch tasks' });
  }

  const total = await Task.countDocuments(query);

  res.json({ tasks, page: Number(page), pages: Math.ceil(total / limit), total });
};

const getTaskById = async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, owner: req.user._id });
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
};

const updateTask = async (req, res) => {
  const updates = req.body;
  if (req.file) updates.attachment = req.file.filename; // update attachment if uploaded

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, owner: req.user._id },
    updates,
    { new: true }
  );

  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
};

const deleteTask = async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
  if (!task) return res.status(404).json({ message: 'Task not found' });

  // Optionally remove attachment file
  if (task.attachment) {
    const filePath = path.join(process.cwd(), process.env.UPLOAD_DIR || 'uploads', task.attachment);
    fs.unlink(filePath, (err) => { if (err) console.warn('File delete error:', err.message); });
  }

  res.json({ message: 'Task deleted' });
};

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask };
