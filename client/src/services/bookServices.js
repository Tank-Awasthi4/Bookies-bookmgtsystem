import api from "./api";
const getAllBooks = async(params={})=>{
    try{
        const response = await api.get('/api/books',{params});
        return response.data.data;
    }catch(error){
        const message = error.response?.data?.message || 'failed to feed the data'
        throw message;
    }
};
const getBookById = async(id)=>{
    try{
        const response = await api.get(`/api/books/${id}`);
        return response.data.data;
    }catch(error){
        const message = error.response?.data?.message || 'failed to fetch book details.';
        throw message;
    }
};
const createBook = async(bookData, coverFile)=>{
    try{
        const formData = new FormData();
        formData.append('title', bookData.title);
        formData.append('author', bookData.author);
        formData.append('genre', bookData.genre);
        formData.append('isbn', bookData.isbn);
        formData.append('totalCopies', bookData.totalCopies);
        formData.append('borrowFee', bookData.borrowFee);
        if (coverFile) {
            formData.append('cover', coverFile);
        }
        const response = await api.post('/api/books', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data.data;
    }catch(error){
        const message = error.response?.data?.message || 'failed to create book';
        throw message;
    }
};
const updateBook = async(id, bookData, coverFile)=>{
    try{
        const formData = new FormData();
        if (bookData.title) formData.append('title', bookData.title);
        if (bookData.author) formData.append('author', bookData.author);
        if (bookData.genre) formData.append('genre', bookData.genre);
        if (bookData.isbn) formData.append('isbn', bookData.isbn);
        if (bookData.totalCopies) formData.append('totalCopies', bookData.totalCopies);
        if (bookData.availableCopies) formData.append('availableCopies', bookData.availableCopies);
        if (bookData.borrowFee) formData.append('borrowFee', bookData.borrowFee);
        if (coverFile) {
            formData.append('cover', coverFile);
        }
        const response = await api.put(`/api/books/${id}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data.data;
    }catch(error){
        const message = error.response?.data?.message || 'failed to update book';
        throw message;
    }
};
export default{
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
};
