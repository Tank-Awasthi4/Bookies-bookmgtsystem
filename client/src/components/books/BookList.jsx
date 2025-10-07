import { useState, useEffect, useCallback } from "react";
import { Container, Row, Col, Alert, Spinner } from "react-bootstrap";
import bookServices from "../../services/bookServices";
import BookCard from "./BookCard";
import SearchBar from "./SearchBar";
const BookList = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchParams, setSearchParams] = useState({});
    const fetchBooks = useCallback(async(params)=>{
        setLoading(true);
        setError(null);
        try{
            const data= await bookServices.getAllBooks(params);
            setBooks(data);
        }catch(err){
            setError(err);
            setBooks([]);
        }finally{
            setLoading(false)
        }
    },[]);
    useEffect(()=>{
        fetchBooks(searchParams);
    },[fetchBooks,searchParams]);
    const handleSearch = (newParams)=>{
        setSearchParams(newParams);
    };
    return (
    <Container className="my-5">
      <h1 className="bookies-heading text-center mb-4">Book Catalog</h1>
      <SearchBar onSearch={handleSearch} />
      {loading && (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
          <p className="mt-2">Loading books...</p>
        </div>
      )}
      {error && <Alert variant="danger" className="text-center">{error}</Alert>}
      {!loading && books.length === 0 && !error && (
        <Alert variant="info" className="text-center">
          No books found matching your criteria.
        </Alert>
      )}
      <Row xs={1} md={2} lg={4} className="g-4">
        {books.map((book) => (
          <Col key={book._id}>
            <BookCard book={book} />
          </Col>
        ))}
      </Row>
    </Container>
    );
};
export default BookList;