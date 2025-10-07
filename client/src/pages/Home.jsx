import React, { useState, useEffect } from 'react';
import { Container, Button, Form, Row, Col, Card, InputGroup, FormControl, Spinner, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import bookServices from '../services/bookServices';
const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);
      try {
        const allBooks = await bookServices.getAllBooks();
        setBooks(allBooks);
        setFilteredBooks(allBooks);
      } catch (err) {
        setError(err.message || 'Failed to load books.');
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);
  useEffect(() => {
    if (!searchQuery) {
      setFilteredBooks(books);
    } else {
      const lowerQuery = searchQuery.toLowerCase();
      const filtered = books.filter(
        (book) =>
          book.title.toLowerCase().includes(lowerQuery) ||
          (book.author && book.author.toLowerCase().includes(lowerQuery))
      );
      setFilteredBooks(filtered);
    }
  }, [searchQuery, books]);
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000'
  return (
    <div
      className="home-page-container text-white"
      style={{
        background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)',
        minHeight: '100vh',
        paddingTop: '3rem',
        paddingBottom: '3rem',
      }}
    >
      <Container>
        <h1 className="display-3 fw-bold text-center" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.7)' }}>
          Bookies Digital Library
        </h1>
        <p className="lead text-center mb-4">
          Find your next read from our extensive catalog of books. Log in to borrow and manage your collection.
        </p>
        <Form className="mb-4">
          <InputGroup>
            <FormControl
              placeholder="Search books by title or author..."
              aria-label="Search books"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button variant="primary" as={Link} to="/books">
              Browse All
            </Button>
          </InputGroup>
        </Form>
        {loading && <Spinner animation="border" className="d-block mx-auto my-4" />}
        {error && <Alert variant="danger">{error}</Alert>}
        {!loading && !error && (
          <>
            <h3 className="mb-3">Featured Books</h3>
            {filteredBooks.length === 0 ? (
              <p>No books found matching your search.</p>
            ) : (
              <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                {filteredBooks.slice(0, 8).map((book) => (
                  <Col key={book._id}>
                    <Card className="h-100 text-dark">
                      {book.coverImage ? (
                        <Card.Img
                          variant="top"
                          src={`${apiUrl}/uploads/${book.coverImage}`}
                          alt={book.title}
                          style={{ height: '250px', objectFit: 'cover' }}
                        />
                      ) : (
                        <div
                          style={{
                            height: '250px',
                            backgroundColor: '#ddd',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            fontSize: '1.5rem',
                            color: '#666',
                          }}
                        >
                          No Image
                        </div>
                      )}
                      <Card.Body>
                        <Card.Title>{book.title}</Card.Title>
                        <Card.Text>{book.author}</Card.Text>
                        <Button as={Link} to={`/books/${book._id}`} variant="primary" size="sm">
                          View Details
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            )}
          </>
        )}
        <div className="text-center mt-5">
          <Button as={Link} to="/books" variant="light" size="lg" className="fw-bold">
            Browse Books Now
          </Button>
        </div>
      </Container>
    </div>
  );
};
export default Home;
