
const mongoose = require('mongoose');
const bookSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        unique: true,
    },
    author: {
        type: String,
        required: true,
        trim: true,
    },
    genre: {
        type: String,
        required: true,
        trim: true,
    },
    isbn: {
        type: String,
        required: true,
        unique: true,
        match: /^\d{10,13}$/,
    },
    totalCopies: {
        type: Number,
        required: true,
        min: 0,
    },
    availableCopies: {
        type: Number,
        required: true,
        min: 0,
    },
    averageRating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
    },
    borrowFee: {
        type: Number,
        required: true,
        default: 1.00,
        min: 0,
    },
    coverImage: {
        type: String,
        default: null,
    },
    isActive: {
        type: Boolean,
        default: true,
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
});
bookSchema.virtual('isAvailable').get(function() {
    return this.availableCopies > 0;
});
bookSchema.statics.searchBooks = async function(query, genre, availableOnly) {
    const filter = { isActive: true };
    if (query) {
        filter.$or = [
            { title: { $regex: query, $options: 'i' } },
            { author: { $regex: query, $options: 'i' } }
        ];
    }
    if (genre) {
        filter.genre = genre;
    }
    if (availableOnly) {
        filter.availableCopies = { $gt: 0 };
    }
    return this.find(filter).sort({ averageRating: -1, title: 1 });
};
const Book = mongoose.model('Book', bookSchema);
module.exports = Book;