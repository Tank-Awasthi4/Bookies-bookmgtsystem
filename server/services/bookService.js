
const bookRepository = require('../repositories/bookRepository');
class BookService {
    async createBook(bookData) {
        bookData.availableCopies = bookData.totalCopies;
        return await bookRepository.create(bookData);
    }
    async getBookById(id) {
        return await bookRepository.findById(id);
    }
    async getAllBooks(filter = {}, availableOnly = false) {
        if (availableOnly) {
            filter.availableCopies = { $gt: 0 };
        }
        return await bookRepository.findAll(filter);
    }
    async updateBook(id, updateData) {
        const existingBook = await bookRepository.findById(id);
        if (!existingBook) throw new Error('Book not found.');
        if (updateData.totalCopies !== undefined && updateData.availableCopies !== undefined) {
            if (updateData.availableCopies > updateData.totalCopies) {
                throw new Error('Available copies cannot exceed total copies');
            }
        }
        if (updateData.totalCopies !== undefined && updateData.totalCopies < existingBook.totalCopies) {
            if (updateData.availableCopies === undefined || updateData.availableCopies > updateData.totalCopies) {
                updateData.availableCopies = Math.min(existingBook.availableCopies, updateData.totalCopies);
            }
        }
        const updatedBook = await bookRepository.updateById(id, updateData);
        if (!updatedBook) throw new Error('Book not found.');
        return updatedBook;
    }
    async deleteBook(id) {
        const deletedBook = await bookRepository.deleteById(id); 
        if (!deletedBook) throw new Error('Book not found.');
    }
    async searchBooks(query, genre, availableOnly) {
        return await bookRepository.searchBooks(query, genre, availableOnly);
    }
}
module.exports = new BookService();