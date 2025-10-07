
const mongoose = require('mongoose');
const reviewSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    book: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Book',
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5,
    },
    comment: {
        type: String,
        trim: true,
    },
    isApproved: {
        type: Boolean,
        default: false,
    }
}, {
    timestamps: true,
});
reviewSchema.index({ user: 1, book: 1 }, { unique: true });
reviewSchema.statics.updateBookRating = async function(bookId) {
    const stats = await this.aggregate([
        { $match: { book: bookId, isApproved: true } }, 
        {
            $group: {
                _id: '$book',
                avgRating: { $avg: '$rating' },
            }
        }
    ]);
    const averageRating = stats.length > 0 ? stats[0].avgRating : 0;
    await mongoose.model('Book').findByIdAndUpdate(bookId, {
        averageRating: Math.round(averageRating * 10) / 10,
    });
};
reviewSchema.post('save', async function() {
    await this.constructor.updateBookRating(this.book);
});
reviewSchema.post('remove', async function() {
    await this.constructor.updateBookRating(this.book);
});
const Review = mongoose.model('Review', reviewSchema);
module.exports = Review;