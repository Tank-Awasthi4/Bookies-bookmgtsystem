import React, { useState, useEffect } from 'react';
import adminService from '../services/adminService';
import Bookform from '../components/admin/Bookform';
import { useAuth } from '../context/AuthContext';
import { Container, Row, Col, Button, Table, Modal, Form, Alert, Spinner } from 'react-bootstrap';

/**
 * @description Admin page for managing books (CRUD operations)
 * @returns {JSX.Element} The AdminBookManagement page component
 */
const AdminBookManagement = () => {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [bookToEdit, setBookToEdit] = useState(null);
  const { user } = useAuth();
  useEffect(() => {
    fetchBooks();
  }, []);
  useEffect(() => {
    const filtered = books.filter(book =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredBooks(filtered);
  }, [searchTerm, books]);
  const fetchBooks = async () => {
    if (!user || user.role !== 'admin') return;
    setLoading(true);
    try {
      const data = await adminService.getAllBooks();
      setBooks(data);
      setFilteredBooks(data);
    } catch (error) {
      setMessage(`Error fetching books: ${error}`);
    } finally {
      setLoading(false);
    }
  };
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this book?')) return;
    setLoading(true);
    try {
      await adminService.deleteBook(id);
      setMessage('Book deleted successfully!');
      fetchBooks();
    } catch (error) {
      setMessage(`Error deleting book: ${error}`);
    } finally {
      setLoading(false);
    }
  };
  const handleCreateSuccess = () => {
    setShowCreateModal(false);
    setMessage('Book created successfully!');
    fetchBooks();
  };
  const handleEditSuccess = () => {
    setShowEditModal(false);
    setBookToEdit(null);
    setMessage('Book updated successfully!');
    fetchBooks();
  };
  if (!user || user.role !== 'admin') {
    return <Alert variant="danger">Access denied. Admin privileges required.</Alert>;
  }
  return (
    <Container className="mt-4">
      <Row>
        <Col>
          <h2>Admin Book Management</h2>
          {message && (
            <Alert variant={message.includes('Error') ? 'danger' : 'success'} onClose={() => setMessage('')} dismissible>
              {message}
            </Alert>
          )}
          <div className="d-flex justify-content-between mb-3">
            <Form.Control
              type="text"
              placeholder="Search books by title or author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ maxWidth: '300px' }}
            />
            <Button variant="primary" onClick={() => setShowCreateModal(true)}>
              Create New Book
            </Button>
          </div>
          {loading ? (
            <Spinner animation="border" />
          ) : (
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Genre</th>
                  <th>ISBN</th>
                  <th>Total Copies</th>
                  <th>Available Copies</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBooks.map((book) => (
                  <tr key={book._id}>
                    <td>{book.title}</td>
                    <td>{book.author}</td>
                    <td>{book.genre}</td>
                    <td>{book.isbn}</td>
                    <td>{book.totalCopies}</td>
                    <td>{book.availableCopies}</td>
                    <td>
                      <Button
                        variant="warning"
                        size="sm"
                        className="me-2"
                        onClick={() => {
                          setBookToEdit(book);
                          setShowEditModal(true);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(book._id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Col>
      </Row>
      {/* Create Modal */}
      <Modal show={showCreateModal} onHide={() => setShowCreateModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Create New Book</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Bookform onSuccess={handleCreateSuccess} />
        </Modal.Body>
      </Modal>
      {/* Edit Modal */}
      <Modal show={showEditModal} onHide={() => { setShowEditModal(false); setBookToEdit(null); }} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Edit Book</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Bookform bookToEdit={bookToEdit} onSuccess={handleEditSuccess} />
        </Modal.Body>
      </Modal>
    </Container>
  );
};
export default AdminBookManagement;
