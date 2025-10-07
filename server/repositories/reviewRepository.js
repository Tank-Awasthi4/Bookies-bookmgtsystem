const Review = require('../models/Review');
class ReviewRepository {
    async create(reviewData) {
        const review = new Review(reviewData);
        return await review.save();
    }
    async findById(id) {
        return await Review.findById(id).populate('user book');
    }
    async findByBookId(bookId) {
        return await Review.find({ book: bookId, isApproved: true }).populate('user').sort({ createdAt: -1 });
    }
    async findByUserAndBook(userId, bookId) {
        return await Review.findOne({ user: userId, book: bookId });
    }
    async findAll() {
        return await Review.find().populate('user book').sort({ createdAt: -1 });
    }
    async updateById(id, updateData) {
        return await Review.findByIdAndUpdate(id, updateData, { new: true });
    }
    async deleteById(id) {
        return await Review.findByIdAndDelete(id);
    }
    async approveReview(id) {
        return await Review.findByIdAndUpdate(id, { isApproved: true }, { new: true });
    }
}
module.exports = new ReviewRepository();
