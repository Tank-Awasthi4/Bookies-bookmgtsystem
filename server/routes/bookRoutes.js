const express = require('express');
const multer = require('multer');
const path = require('path');
const bookController = require('../controllers/bookController');
const { protect, role } = require('../middleware/authMiddleware');
const { validateBookCreate, validateBookUpdate } = require('../middleware/validationMiddleware');
const router = express.Router();
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../uploads'));
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });
router.get('/', bookController.getAll.bind(bookController));
router.get('/search', bookController.search.bind(bookController));
router.get('/:id', bookController.getOne.bind(bookController));
router.post('/', upload.single('coverImage'), protect, role('admin'), validateBookCreate, bookController.create.bind(bookController));
router.put('/:id', upload.single('coverImage'), protect, role('admin'), validateBookUpdate, bookController.update.bind(bookController));
router.delete('/:id', protect, role('admin'), bookController.delete.bind(bookController));
module.exports = router;
