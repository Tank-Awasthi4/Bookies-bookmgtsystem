import React, { useState, useEffect, useRef } from 'react';
import { Form, Button, Alert, Spinner, Image } from 'react-bootstrap';
import adminService from '../../services/adminService';

/**
 * @description Book form component for creating and editing books
 * @param {Object} props - Component props
 * @param {Object} props.bookToEdit - Book object to edit (optional)
 * @param {Function} props.onSuccess - Callback function on successful create/update
 * @returns {JSX.Element} The BookForm component
 */
const BookForm = ({ bookToEdit, onSuccess }) => {
  const isEditing = !!bookToEdit;
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    isbn: '',
    totalCopies: '',
    borrowFee: '',
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);
  useEffect(() => {
    if (isEditing && bookToEdit) {
      setFormData({
        title: bookToEdit.title || '',
        author: bookToEdit.author || '',
        genre: bookToEdit.genre || '',
        isbn: bookToEdit.isbn || '',
        totalCopies: bookToEdit.totalCopies || '',
        borrowFee: bookToEdit.borrowFee || '',
      });
      setImagePreview(bookToEdit.coverImageUrl || null);
    } else {
      setFormData({
        title: '',
        author: '',
        genre: '',
        isbn: '',
        totalCopies: '',
        borrowFee: '',
      });
      setImagePreview(null);
    }
  }, [bookToEdit, isEditing]);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(null);
  };
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
    setError(null);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const formDataToSend = new FormData();
    Object.keys(formData).forEach(key => {
      formDataToSend.append(key, formData[key]);
    });
    const file = fileInputRef.current?.files[0];
    if (file) {
      formDataToSend.append('coverImage', file);
    }
    try {
      let result;
      if (isEditing) {
        result = await adminService.updateBook(bookToEdit._id, formDataToSend);
      } else {
        result = await adminService.createBook(formDataToSend);
      }
      onSuccess(result);
      if (!isEditing) {
        setFormData({
          title: '',
          author: '',
          genre: '',
          isbn: '',
          totalCopies: '',
          borrowFee: '',
        });
        setImagePreview(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    } catch (err) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };
  return (
    <Form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm bg-white">
      {error && <Alert variant="danger">{error}</Alert>}
      <Form.Group className="mb-3" controlId="bookTitle">
        <Form.Label>Title</Form.Label>
        <Form.Control
          type="text"
          name="title"
          value={formData.title}
          onChange={handleInputChange}
          required
          disabled={loading}
        />
      </Form.Group>
      <Form.Group className="mb-3" controlId="bookAuthor">
        <Form.Label>Author</Form.Label>
        <Form.Control
          type="text"
          name="author"
          value={formData.author}
          onChange={handleInputChange}
          required
          disabled={loading}
        />
      </Form.Group>
      <Form.Group className="mb-3" controlId="bookGenre">
        <Form.Label>Genre</Form.Label>
        <Form.Control
          type="text"
          name="genre"
          value={formData.genre}
          onChange={handleInputChange}
          required
          disabled={loading}
        />
      </Form.Group>
      <Form.Group className="mb-3" controlId="bookIsbn">
        <Form.Label>ISBN</Form.Label>
        <Form.Control
          type="text"
          name="isbn"
          value={formData.isbn}
          onChange={handleInputChange}
          required
          disabled={loading}
        />
      </Form.Group>
      <Form.Group className="mb-3" controlId="bookTotalCopies">
        <Form.Label>Total Copies</Form.Label>
        <Form.Control
          type="number"
          name="totalCopies"
          value={formData.totalCopies}
          onChange={handleInputChange}
          min="0"
          required
          disabled={loading}
        />
      </Form.Group>
      <Form.Group className="mb-3" controlId="bookBorrowFee">
        <Form.Label>Borrow Fee</Form.Label>
        <Form.Control
          type="number"
          step="0.01"
          name="borrowFee"
          value={formData.borrowFee}
          onChange={handleInputChange}
          min="0"
          required
          disabled={loading}
        />
      </Form.Group>
      <Form.Group className="mb-3" controlId="bookCoverImage">
        <Form.Label>Book Cover Image</Form.Label>
        {imagePreview && (
          <div className="mb-3 text-center">
            <Image src={imagePreview} fluid style={{ maxHeight: '200px', border: '1px solid #ccc' }} alt="Cover Preview" />
          </div>
        )}
        <Form.Control
          type="file"
          name="coverImage"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          disabled={loading}
        />
        <Form.Text className="text-muted">
          {isEditing ? 'Only select a file if you want to upload a new cover.' : 'Upload a cover image for the book.'}
        </Form.Text>
      </Form.Group>
      <Button variant="primary" type="submit" disabled={loading} className="w-100">
        {loading ? <Spinner size="sm" as="span" animation="border" className="me-2" /> : null}
        {loading ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update Book' : 'Create Book')}
      </Button>
    </Form>
  );
};
export default BookForm;
