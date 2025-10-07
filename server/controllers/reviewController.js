const reviewService = require('../services/reviewService');

class ReviewController {
   
    async createReview(req, res) {
        try {
            const { bookId, rating, comment } = req.body;
            const userId = req.user.id;
            const review = await reviewService.createReview(userId, bookId, { rating, comment });
            res.status(201).json({ success: true, data: review });
        } catch (err) {
            console.error('Error in createReview:', err);
            res.status(400).json({ success: false, message: err.message });
        }
    }
    
    async getReviewsByBook(req, res) {
        try {
            const { bookId } = req.params;
            const reviews = await reviewService.getReviewsByBook(bookId);
            res.status(200).json({ success: true, data: reviews });
        } catch (err) {
            console.error('Error in getReviewsByBook:', err);
            res.status(500).json({ success: false, message: err.message });
        }
    }
    
    async getUserReviewForBook(req, res) {
        try {
            const { bookId } = req.params;
            const userId = req.user.id;
            const review = await reviewService.getUserReviewForBook(userId, bookId);
            res.status(200).json({ success: true, data: review });
        } catch (err) {
            console.error('Error in getUserReviewForBook:', err);
            res.status(500).json({ success: false, message: err.message });
        }
    }
    
    async updateReview(req, res) {
        try {
            const { id } = req.params;
            const userId = req.user.id;
            const { rating, comment } = req.body;
            const review = await reviewService.updateReview(id, userId, { rating, comment });
            res.status(200).json({ success: true, data: review });
        } catch (err) {
            console.error('Error in updateReview:', err);
            res.status(400).json({ success: false, message: err.message });
        }
    }
    
    async deleteReview(req, res) {
        try {
            const { id } = req.params;
            const userId = req.user.id;
            await reviewService.deleteReview(id, userId);
            res.status(200).json({ success: true, message: 'Review deleted successfully' });
        } catch (err) {
            console.error('Error in deleteReview:', err);
            res.status(400).json({ success: false, message: err.message });
        }
    }
   
    async approveReview(req, res) {
        try {
            const { id } = req.params;
            const review = await reviewService.approveReview(id);
            res.status(200).json({ success: true, data: review });
        } catch (err) {
            console.error('Error in approveReview:', err);
            res.status(400).json({ success: false, message: err.message });
        }
    }
   
    async getAllReviews(req, res) {
        try {
            const reviews = await reviewService.getAllReviews();
            res.status(200).json({ success: true, data: reviews });
        } catch (err) {
            console.error('Error in getAllReviews:', err);
            res.status(500).json({ success: false, message: err.message });
        }
    }
   
    async filterReviews(req, res) {
        try {
            const { bookId, userId, approved, rating } = req.query;
            const filter = {};
            if (bookId) filter.book = bookId;
            if (userId) filter.user = userId;
            if (approved !== undefined) filter.isApproved = approved === 'true';
            if (rating) filter.rating = parseInt(rating);
            const reviews = await reviewService.filterReviews(filter);
            res.status(200).json({ success: true, data: reviews });
        } catch (err) {
            console.error('Error in filterReviews:', err);
            res.status(500).json({ success: false, message: err.message });
        }
    }
   
    async getPendingReviews(req, res) {
        try {
            const reviews = await reviewService.getPendingReviews();
            res.status(200).json({ success: true, data: reviews });
        } catch (err) {
            console.error('Error in getPendingReviews:', err);
            res.status(500).json({ success: false, message: err.message });
        }
    }
}
module.exports = new ReviewController();
