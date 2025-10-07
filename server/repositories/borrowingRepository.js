const Borrowing = require('../models/Borrowing');

class BorrowingRepository {
    async create(data) {
        const borrowing = new Borrowing(data);
        return await borrowing.save();
    }

    async findById(id) {
        return await Borrowing.findById(id).populate('user book');
    }

    async findByTransactionId(transactionId) {
        return await Borrowing.findOne({ transactionId }).populate('user book');
    }

    async findByUser(userId) {
        return await Borrowing.find({ user: userId }).populate('book').sort({ dueDate: -1 });
    }

    async findActiveBorrowingsByUser(userId) {
        return await Borrowing.find({ user: userId, status: { $in: ['active', 'overdue'] } }).populate('book').sort({ dueDate: 1 });
    }
    async findAllActive() {
        return await Borrowing.find({ status: { $in: ['active', 'overdue'] } }).populate('user book').sort({ dueDate: 1 });
    }
    async findAll(filter = {}) {
        return await Borrowing.find(filter).populate('user book').sort({ createdAt: -1 });
    }
    async deleteById(id) {
        return await Borrowing.findByIdAndDelete(id);
    }
    async updateById(id, updateData) {
        return await Borrowing.findByIdAndUpdate(id, updateData, { new: true });
    }

    async markAsReturned(transactionId, returnedDate = new Date()) {
        const returnedBorrowing = await Borrowing.findOneAndUpdate(
            { transactionId },
            {
                status: 'returned',
                returnDate: returnedDate,
            },
            { new: true }
        ).populate('user book');

        if (!returnedBorrowing) {
            throw new Error(`Borrowing with transaction ID ${transactionId} not found.`);
        }

        return returnedBorrowing;
    }
}
module.exports = new BorrowingRepository();