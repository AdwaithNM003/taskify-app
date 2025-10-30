const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { protect } = require('../middleware/authMiddleware');
const { createTask, getTasks, getTaskById, updateTask, deleteTask } = require('../controllers/taskController');

const uploadDir = process.env.UPLOAD_DIR || 'uploads';
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${Math.round(Math.random()*1E9)}${ext}`);
  }
});
const upload = multer({ storage });

router.use(protect);

router.post('/', upload.single('attachment'), createTask);
router.get('/', getTasks);
router.get('/:id', getTaskById);
router.put('/:id', upload.single('attachment'), updateTask);
router.delete('/:id', deleteTask);

module.exports = router;
