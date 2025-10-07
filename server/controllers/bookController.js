const bookService = require('../services/bookService');
const { isValidObjectId } = require('mongoose'); 

class BookController {
   
    async getAll(req, res) {
        try {
            const filter = {};
            if (req.query.genre) {
                filter.genre = req.query.genre.trim();
            }
            const availableOnly = req.query.availableOnly === 'true';
            const books = await bookService.getAllBooks(filter, availableOnly);
            res.status(200).json({ success: true, data: books });
        } catch (err) {
            console.error('Error in getAll books:', err);
            res.status(500).json({ success: false, message: err.message });
        }
    }
   
    async getOne(req, res) {
        try {
            const id = req.params.id;
            if (!isValidObjectId(id)) {
                return res.status(400).json({ success: false, message: 'Invalid book ID format' });
            }
            const book = await bookService.getBookById(id);
            if (!book) {
                return res.status(404).json({ success: false, message: 'Book not found' });
            }
            res.status(200).json({ success: true, data: book });
        } catch (err) {
            console.error('Error in getOne book:', err);
            res.status(500).json({ success: false, message: err.message });
        }
    }
    
    async create(req, res) {
        try {
            console.log('Creating book with data:', req.body);
            if (req.file) {
                req.body.coverImage = req.file.filename;
            }
            const totalCopies = parseInt(req.body.totalCopies);
            const borrowFee = parseFloat(req.body.borrowFee);
            if (isNaN(totalCopies) || totalCopies < 0) {
                return res.status(400).json({ success: false, message: 'Invalid totalCopies value' });
            }
            if (isNaN(borrowFee) || borrowFee < 0) {
                return res.status(400).json({ success: false, message: 'Invalid borrowFee value' });
            }
            req.body.totalCopies = totalCopies;
            req.body.borrowFee = borrowFee;
            console.log('After conversion:', req.body);
            const book = await bookService.createBook(req.body);
            res.status(201).json({ success: true, data: book });
        } catch (err) {
            console.error('Error in create book:', err);
            console.error('Error details:', err.errors || err);
            res.status(400).json({ success: false, message: err.message });
        }
    }
   
    async update(req, res) {
        try {
            const id = req.params.id;
            if (!isValidObjectId(id)) {
                return res.status(400).json({ success: false, message: 'Invalid book ID format' });
            }
            if (req.file) {
                req.body.coverImage = req.file.filename;
            }
            if (req.body.totalCopies !== undefined) {
                const totalCopies = parseInt(req.body.totalCopies);
                if (isNaN(totalCopies) || totalCopies < 0) {
                    return res.status(400).json({ success: false, message: 'Invalid totalCopies value' });
                }
                req.body.totalCopies = totalCopies;
            }
            if (req.body.borrowFee !== undefined) {
                const borrowFee = parseFloat(req.body.borrowFee);
                if (isNaN(borrowFee) || borrowFee < 0) {
                    return res.status(400).json({ success: false, message: 'Invalid borrowFee value' });
                }
                req.body.borrowFee = borrowFee;
            }
            const book = await bookService.updateBook(id, req.body);
            if (!book) {
                return res.status(404).json({ success: false, message: 'Book not found' });
            }
            res.status(200).json({ success: true, data: book });
        } catch (err) {
            console.error('Error in update book:', err);
            res.status(400).json({ success: false, message: err.message });
        }
    }
   
    async delete(req, res) {
        try {
            const id = req.params.id;
            if (!isValidObjectId(id)) {
                return res.status(400).json({ success: false, message: 'Invalid book ID format' });
            }
            const deletedBook = await bookService.deleteBook(id);
            if (!deletedBook) {
                return res.status(404).json({ success: false, message: 'Book not found' });
            }
            res.status(200).json({ success: true, message: 'Book deleted successfully' });
        } catch (err) {
            console.error('Error in delete book:', err);
            res.status(400).json({ success: false, message: err.message });
        }
    }
   
    async search(req, res) {
        try {
            const { query, genre, available } = req.query;
            if (query && typeof query !== 'string') {
                return res.status(400).json({ success: false, message: 'Query must be a string' });
            }
            const books = await bookService.searchBooks(query || '', genre || '', available === 'true');
            res.status(200).json({ success: true, data: books });
        } catch (err) {
            console.error('Error in search books:', err);
            res.status(500).json({ success: false, message: err.message });
        }
    }
}
module.exports = new BookController();
