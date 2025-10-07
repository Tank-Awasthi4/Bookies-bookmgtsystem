const mongoose = require('mongoose');
const moment = require('moment'); 

const borrowingSchema = mongoose.Schema({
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
    borrowDate: {
        type: Date,
        required: true,
        default: Date.now,
    },
    dueDate: {
        type: Date,
        required: true,
    },
    returnDate: {
        type: Date,
        default: null,
    },
    borrowFee: {
        type: Number,
        required: true,
        min: 0,
    },
    lateFee: {
        type: Number,
        default: 0,
        min: 0,
    },
    status: {
        type: String,
        enum: ['active', 'overdue', 'returned'],
        default: 'active',
    },
    transactionId: {
        type: String,
        unique: true,
        required: true,
    },
}, {
    timestamps: true,
});

borrowingSchema.methods.calculateLateFee = function() {
    const returnDay = this.returnDate || new Date();
    const dueMoment = moment(this.dueDate).startOf('day');
    const returnMoment = moment(returnDay).startOf('day');
    
    // Check if return date is strictly after due date
    if (returnMoment.isAfter(dueMoment)) { 
        const daysLate = returnMoment.diff(dueMoment, 'days');
        const dailyPenalty = 1.00; // Example daily late fee
        this.lateFee = daysLate * dailyPenalty;
    } else {
        this.lateFee = 0;
    }
};

borrowingSchema.pre('save', function(next) {
    // 1. Calculate late fee and mark as returned if returnDate is set/modified
    if (this.isModified('returnDate') && this.returnDate) {
        this.calculateLateFee();
        this.status = 'returned';
    }
    
    // 2. Check for overdue status if the book hasn't been returned
    if (!this.returnDate && (this.isModified('dueDate') || this.isNew || this.isModified('status'))) {
        if (moment(this.dueDate).isBefore(moment().startOf('day')) && this.status === 'active') {
            this.status = 'overdue';
        }
    }
    next();
});

const Borrowing = mongoose.model('Borrowing', borrowingSchema);
module.exports = Borrowing;