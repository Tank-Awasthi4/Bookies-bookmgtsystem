const borrowingRepository = require('../repositories/borrowingRepository');
const bookRepository = require('../repositories/bookRepository');
const userRepository = require('../repositories/userRepository');
const { v4: uuidv4 } = require('uuid');

class BorrowingService {
    async borrowBook(userId, bookId, dueDate) {
        const user = await userRepository.findById(userId);
        const book = await bookRepository.findById(bookId);

        if (!user) throw new Error('User not found.');
        if (!book) throw new Error('Book not found.');
        if (book.availableCopies <= 0) {
            throw new Error('Not enough copies available for borrowing.');
        }
        if (!user.canBorrow || !user.canBorrow()) {
            throw new Error('You have reached your borrowing limit.');
        }

        const transactionId = uuidv4();
        if (!dueDate) {
            dueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
        }

        const borrowing = await borrowingRepository.create({
            user: userId,
            book: bookId,
            dueDate,
            transactionId,
            borrowFee: book.borrowFee || 0,
            status: 'active'
        });

        await bookRepository.updateCopies(bookId, -1);

        const borrowedBookData = {
            book: bookId,
            borrowedDate: borrowing.borrowDate,
            dueDate,
            isReturned: false,
            transactionId,
        };
        await userRepository.addBorrowedBook(userId, borrowedBookData);

        return borrowing;
    }

    async returnBook(transactionId) {
        const borrowing = await borrowingRepository.findByTransactionId(transactionId);

        if (!borrowing) throw new Error('Borrowing transaction not found.');
        if (borrowing.status === 'returned') throw new Error('Book already returned.');

        const updatedBorrowing = await borrowingRepository.markAsReturned(transactionId);

        await bookRepository.updateCopies(borrowing.book._id, 1);

        const userUpdateData = {
            book: updatedBorrowing.book._id,
            borrowedDate: updatedBorrowing.borrowDate,
            dueDate: updatedBorrowing.dueDate,
            returnedDate: updatedBorrowing.returnDate,
            isReturned: true,
            transactionId,
        };
        await userRepository.updateBorrowedBook(
            updatedBorrowing.user._id,
            transactionId,
            userUpdateData
        );

        return updatedBorrowing;
    }

    async getUserBorrowings(userId) {
        return await borrowingRepository.findByUser(userId);
    }

    async getActiveBorrowings(userId) {
        return await borrowingRepository.findActiveBorrowingsByUser(userId);
    }
    async getAllActiveBorrowings() {
        return await borrowingRepository.findAllActive();
    }
    async getAllBorrowings(filter = {}) {
        return await borrowingRepository.findAll(filter);
    }
    async getBorrowingById(id) {
        return await borrowingRepository.findById(id);
    }
    async updateBorrowing(id, updateData) {
        return await borrowingRepository.updateById(id, updateData);
    }
    async deleteBorrowing(id) {
        return await borrowingRepository.deleteById(id);
    }

    async createBorrowingFromPayment(userId, bookId, borrowFee, transactionId) {
        const user = await userRepository.findById(userId);
        const book = await bookRepository.findById(bookId);

        if (!user) throw new Error('User not found.');
        if (!book) throw new Error('Book not found.');
        if (book.availableCopies <= 0) {
            throw new Error('Not enough copies available for borrowing.');
        }
        if (!user.canBorrow()) {
            throw new Error('You have reached your borrowing limit.');
        }

        const dueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);

        const borrowing = await borrowingRepository.create({
            user: userId,
            book: bookId,
            dueDate,
            transactionId,
            borrowFee,
            status: 'active'
        });

        await bookRepository.updateCopies(bookId, -1);

        const borrowedBookData = {
            book: bookId,
            borrowedDate: borrowing.borrowDate,
            dueDate,
            isReturned: false,
            transactionId,
        };
        await userRepository.addBorrowedBook(userId, borrowedBookData);

        return borrowing;
    }

    async getBorrowingByTransactionId(transactionId) {
        return await borrowingRepository.findByTransactionId(transactionId);
    }
}
module.exports = new BorrowingService();
