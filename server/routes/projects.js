const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Project = require('../models/Project');
const Task = require('../models/Task');

// Create project
router.post('/', auth, async (req, res) => {
  try {
    const { name, description } = req.body;
    const project = new Project({ name, description, owner: req.user.id, members: [req.user.id] });
    await project.save();
    res.json(project);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

// List user's projects
router.get('/', auth, async (req, res) => {
  try {
    const projects = await Project.find({ members: req.user.id }).sort({ updatedAt: -1 });
    res.json(projects);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

// Get project with tasks
router.get('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    const tasks = await Task.find({ project: project._id }).sort({ position: 1, createdAt: 1 });
    res.json({ project, tasks });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

// Create task
router.post('/:id/tasks', auth, async (req, res) => {
  try {
    const { title, description, status } = req.body;
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    const count = await Task.countDocuments({ project: project._id, status: status || 'todo' });
    const task = new Task({ project: project._id, title, description, status: status || 'todo', position: count });
    await task.save();
    res.json(task);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

// Update task (drag/drop or edit)
router.put('/tasks/:taskId', auth, async (req, res) => {
  try {
    const { title, description, status, position } = req.body;
    const task = await Task.findById(req.params.taskId);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    // If status changed and position provided, adjust
    if (typeof status === 'string' && typeof position === 'number') {
      // decrement positions of tasks after the source position in old column
      if (task.status !== status) {
        // reduce positions in old column
        await Task.updateMany({ project: task.project, status: task.status, position: { $gt: task.position } }, { $inc: { position: -1 } });
        // increase positions for tasks at/after new position in new column
        await Task.updateMany({ project: task.project, status, position: { $gte: position } }, { $inc: { position: 1 } });
        task.status = status;
        task.position = position;
      } else {
        // moving within same column
        if (position > task.position) {
          // others shift left
          await Task.updateMany({ project: task.project, status, position: { $gt: task.position, $lte: position } }, { $inc: { position: -1 } });
        } else if (position < task.position) {
          await Task.updateMany({ project: task.project, status, position: { $gte: position, $lt: task.position } }, { $inc: { position: 1 } });
        }
        task.position = position;
      }
    }

    if (title) task.title = title;
    if (description) task.description = description;
    await task.save();
    res.json(task);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

// Delete task
router.delete('/tasks/:taskId', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    // shift positions
    await Task.updateMany({ project: task.project, status: task.status, position: { $gt: task.position } }, { $inc: { position: -1 } });
    await task.remove();
    res.json({ message: 'Deleted' });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

module.exports = router;