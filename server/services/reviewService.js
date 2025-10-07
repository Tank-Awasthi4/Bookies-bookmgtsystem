const reviewRepository = require('../repositories/reviewRepository');
const bookRepository = require('../repositories/bookRepository');
class ReviewService {
    async createReview(userId, bookId, reviewData) {
        const existingReview = await reviewRepository.findByUserAndBook(userId, bookId);
        if (existingReview) {
            throw new Error('You have already reviewed this book.');
        }
        const review = await reviewRepository.create({
            user: userId,
            book: bookId,
            ...reviewData,
            isApproved: false 
        });
        return review;
    }
    async getReviewsByBook(bookId) {
        return await reviewRepository.findByBookId(bookId);
    }
    async getUserReviewForBook(userId, bookId) {
        return await reviewRepository.findByUserAndBook(userId, bookId);
    }
    async updateReview(reviewId, userId, updateData) {
        const review = await reviewRepository.findById(reviewId);
        if (!review) {
            throw new Error('Review not found.');
        }
        if (review.user._id.toString() !== userId && userId !== 'admin') { 
            throw new Error('Not authorized to update this review.');
        }
        const updatedReview = await reviewRepository.updateById(reviewId, updateData);
        return updatedReview;
    }
    async deleteReview(reviewId, userId) {
        const review = await reviewRepository.findById(reviewId);
        if (!review) {
            throw new Error('Review not found.');
        }
        if (review.user._id.toString() !== userId && userId !== 'admin') {
            throw new Error('Not authorized to delete this review.');
        }
        await reviewRepository.deleteById(reviewId);
    }
    async approveReview(reviewId) {
        return await reviewRepository.approveReview(reviewId);
    }
    async getAllReviews() {
        return await reviewRepository.findAll();
    }
    async filterReviews(filter = {}) {
        return await reviewRepository.findAll(filter);
    }
    async getPendingReviews() {
        return await reviewRepository.findAll({ isApproved: false });
    }
}
module.exports = new ReviewService();
