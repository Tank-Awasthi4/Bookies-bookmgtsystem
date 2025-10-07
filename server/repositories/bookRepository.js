
const Book = require('../models/Book');
class BookRepository{
    async create(bookData){
        const book = new Book(bookData);
        return await book.save();
    }
    async findById(id) {
        return await Book.findById(id);
    }
    async findAll(filter={}){
        return await Book.find({ isActive: true, ...filter });
    }
    async updateById(id,updateData){
        return await Book.findByIdAndUpdate(id,updateData,{new:true});
    }
    async deleteById(id) {
        return await Book.findByIdAndUpdate(id, { isActive: false }, { new: true });
    }
    async searchBooks(query, genre, availableOnly = false) {
        return await Book.searchBooks(query, genre, availableOnly);
    }
    async updateCopies(bookId, change) {
        const updatedBook = await Book.findByIdAndUpdate(
            bookId, 
            { $inc: { availableCopies: change } }, 
            { new: true } 
        );
        if (!updatedBook) throw new Error('Book not found for copy update.');
        if (updatedBook.availableCopies < 0 || updatedBook.availableCopies > updatedBook.totalCopies) {
             throw new Error("Copy count integrity violated. Available copies out of bounds.");
        }
        return updatedBook;
    }
}
module.exports=new BookRepository();