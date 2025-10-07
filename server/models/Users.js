
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const borrowedBookSchema = mongoose.Schema({
    book: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Book',
    },
    borrowedDate: {
        type: Date,
        required: true,
    },
    dueDate: {
        type: Date,
        required: true,
    },
    returnedDate: {
        type: Date,
        default: null,
    },
    isReturned: {
        type: Boolean,
        required: true,
        default: false,
    },
    transactionId: {
        type: String,
        required: true,
    },
}, { _id: false });
const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
        select: false, 
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    },
    membershipType: {
        type: String,
        enum: ['standard', 'premium'],
        default: 'standard',
    },
    maxBorrowLimit: {
        type: Number,
        default: function() {
            return this.membershipType === 'premium' ? 5 : 3;
        },
    },
    borrowedBooks: [borrowedBookSchema],
    isActive: {
        type: Boolean,
        default: true,
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
    verificationToken: {
        type: String,
    },
    resetPasswordToken: {
        type: String,
    },
    resetPasswordExpire: {
        type: Date,
    },
}, {
    timestamps: true,
    toJSON: { virtuals: true }, 
    toObject: { virtuals: true }
});
userSchema.virtual('activeBorrowingsCount').get(function() {
    return this.borrowedBooks.filter(book => !book.isReturned).length;
});
userSchema.methods.comparePassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};
userSchema.methods.canBorrow = function() {
    return this.activeBorrowingsCount < this.maxBorrowLimit;
};
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) {
        return next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});
const User = mongoose.model('User', userSchema);
module.exports = User;