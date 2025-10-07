const express = require('express');
const borrowingController = require('../controllers/borrowingController');
const { protect, role } = require('../middleware/authMiddleware'); 
const router = express.Router();

router.post('/borrow', protect, borrowingController.borrowBook);
router.post('/return', protect, borrowingController.returnBook);
router.get('/my-borrowings', protect, borrowingController.getMyBorrowings);
router.post('/borrow-from-stripe', protect, borrowingController.borrowFromStripeSession);

router.get('/', protect, role('admin'), borrowingController.getAllBorrowings);
router.get('/:id', protect, role('admin'), borrowingController.getBorrowingById); 
router.put('/:id', protect, role('admin'), borrowingController.updateBorrowing); 
router.delete('/:id', protect, role('admin'), borrowingController.deleteBorrowing); 

module.exports = router;