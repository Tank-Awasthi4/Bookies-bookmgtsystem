const borrowingService = require('../services/borrowingService');

class BorrowingController {

    async borrowBook(req, res) {
        try {
            const { bookId, dueDate } = req.body;
            const userId = req.user.id;
            const borrowing = await borrowingService.borrowBook(userId, bookId, dueDate);
            res.status(201).json({ success: true, data: borrowing });
        } catch (err) {
            console.error('Error in borrowBook:', err);
            res.status(400).json({ success: false, message: err.message });
        }
    }
    
    async returnBook(req, res) {
        try {
            const { transactionId } = req.body;
            const borrowing = await borrowingService.returnBook(transactionId);
            res.status(200).json({ success: true, data: borrowing });
        } catch (err) {
            console.error('Error in returnBook:', err);
            res.status(400).json({ success: false, message: err.message });
        }
    }
    
    async getMyBorrowings(req, res) {
        try {
            const userId = req.user.id;
            // Calls service to fetch all user borrowings
            const borrowings = await borrowingService.getUserBorrowings(userId); 
            res.status(200).json({ success: true, data: borrowings });
        } catch (err) {
            console.error('Error in getMyBorrowings:', err);
            res.status(500).json({ success: false, message: err.message });
        }
    }
    
    // ... (getAllBorrowings, getBorrowingById, etc. methods are already correct)
    async getAllBorrowings(req, res) {
        try {
            const filter = {};
            if (req.query.status) filter.status = req.query.status;
            if (req.query.userId) filter.user = req.query.userId;
            if (req.query.bookId) filter.book = req.query.bookId;
            const borrowings = await borrowingService.getAllBorrowings(filter);
            res.status(200).json({ success: true, data: borrowings });
        } catch (err) {
            console.error('Error in getAllBorrowings:', err);
            res.status(500).json({ success: false, message: err.message });
        }
    }
    
    async getBorrowingById(req, res) {
        try {
            const borrowing = await borrowingService.getBorrowingById(req.params.id);
            if (!borrowing) {
                return res.status(404).json({ success: false, message: 'Borrowing not found' });
            }
            res.status(200).json({ success: true, data: borrowing });
        } catch (err) {
            console.error('Error in getBorrowingById:', err);
            res.status(500).json({ success: false, message: err.message });
        }
    }
    
    async updateBorrowing(req, res) {
        try {
            const borrowing = await borrowingService.updateBorrowing(req.params.id, req.body);
            if (!borrowing) {
                return res.status(404).json({ success: false, message: 'Borrowing not found' });
            }
            res.status(200).json({ success: true, data: borrowing });
        } catch (err) {
            console.error('Error in updateBorrowing:', err);
            res.status(400).json({ success: false, message: err.message });
        }
    }
 
    async deleteBorrowing(req, res) {
        try {
            const borrowing = await borrowingService.deleteBorrowing(req.params.id);
            if (!borrowing) {
                return res.status(404).json({ success: false, message: 'Borrowing not found' });
            }
            res.status(200).json({ success: true, message: 'Borrowing deleted successfully' });
        } catch (err) {
            console.error('Error in deleteBorrowing:', err);
            res.status(400).json({ success: false, message: err.message });
        }
    }

    async borrowFromStripeSession(req, res) {
        try {
            const { sessionId } = req.body;
            const Stripe = require("stripe");
            const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
            const session = await stripe.checkout.sessions.retrieve(sessionId);
            if (session.payment_status === 'paid') {
                const { userId, bookId } = session.metadata;
                const borrowFee = session.amount_total / 100;
                const existing = await borrowingService.getBorrowingByTransactionId(session.id);
                if (!existing) {
                    await borrowingService.createBorrowingFromPayment(userId, bookId, borrowFee, session.id);
                }
            }
            res.status(200).json({ success: true });
        } catch (err) {
            console.error('Error in borrowFromStripeSession:', err);
            res.status(500).json({ success: false, message: err.message });
        }
    }
}
module.exports = new BorrowingController();
