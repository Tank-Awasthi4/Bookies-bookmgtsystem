import { useState } from "react";
import { Form, Row, Col, Button } from "react-bootstrap";
const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState(' ');
    const [genre, setGenre] = useState(' ');
    const genres = ['Fiction', 'Non-Fiction', 'Science', 'Fantasy', 'History'];
    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch({ query, genre });
    };
    return (
        <Form onSubmit={handleSubmit} className="mb-4 p-3 shadow-sm rounded bg-light">
            <Row className="align-items-center">
                <Col md={6} className="mb-2 mb-md-0">
                    <Form.Control
                        type="text"
                        placeholder="Search by Title, Author, or ISBN..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </Col>
                <Col md={3} className="mb-2 mb-md-0">
                    <Form.Select value={genre} onChange={(e) => setGenre(e.target.value)}>
                        <option value="">All Genres</option>
                        {genres.map((g) => (
                            <option key={g} value={g}>{g}</option>
                        ))}
                    </Form.Select>
                </Col>
                <Col md={3}>
                    <Button variant="primary" type="submit" className="w-100 login-button">
                        Search
                    </Button>
                </Col>
            </Row>
        </Form>
    );
};
export default SearchBar
