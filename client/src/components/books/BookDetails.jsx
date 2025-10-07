import { useState, useEffect, useCallback } from "react";
import {
  Container,
  Card,
  Row,
  Col,
  Badge,
  Button,
  Alert,
  Spinner,
  Image,
  Table,
} from "react-bootstrap";
import api from "../../services/api";
import { useParams, Link } from "react-router-dom";
import bookServices from "../../services/bookServices";
import borrowingService from "../../services/borrowingService";
import reviewService from "../../services/reviewService";
import ReviewForm from "../../components/reviews/ReviewForm";
import { useAuth } from "../../context/AuthContext";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

const BookDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isBorrowing, setIsBorrowing] = useState(false);
  const [borrowError, setBorrowError] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [editingReview, setEditingReview] = useState(null);
  const [userReview, setUserReview] = useState(null);
  const [borrowRecords, setBorrowRecords] = useState([]);

  const isAvailable = book && book.availableCopies > 0;
  const borrowFee = book?.borrowFee || 0.5;

  const fetchBookDetails = useCallback(async () => {
    setLoading(true);
    try {
      const data = await bookServices.getBookById(id);
      setBook(data.book || data);
    } catch (err) {
      setError(err.message || "Failed to load book details.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  const fetchReviews = useCallback(async () => {
    try {
      const data = await reviewService.getReviewsByBookId(id);
      setReviews(data);
    } catch (err) {
      console.error("Failed to fetch reviews:", err);
    }
  }, [id]);

  const fetchBorrowingRecords = useCallback(async () => {
    if (!user) return;
    try {
      const data = await borrowingService.getUserBorrowings();
      const borrowings = data.data || data;
      const filtered = borrowings.filter(b => b.book._id === id);
      setBorrowRecords(filtered || []);
    } catch (err) {
      console.error("Failed to fetch borrowing records:", err);
    }
  }, [id, user]);

  const fetchUserReview = useCallback(async () => {
    if (!user) return;
    try {
      const review = await reviewService.getUserReviewForBook(id);
      setUserReview(review);
      if (review && !editingReview) {
        setEditingReview(review);
      }
    } catch (err) {
      console.error("Failed to fetch user review:", err);
    }
  }, [id, user, editingReview]);

  useEffect(() => {
    fetchBookDetails();
    fetchReviews();
    fetchUserReview();
    fetchBorrowingRecords();
  }, [fetchBookDetails, fetchReviews, fetchUserReview, fetchBorrowingRecords]);

  const handleBorrow = async () => {
    if (!user || !isAvailable || isBorrowing) return;
    setIsBorrowing(true);
    setBorrowError(null);
    try {
      const response = await api.post("/api/stripe/create-checkout-session", {
        bookId: book._id,
        borrowFee: book.borrowFee || 0.5,
      });
      if (response.data.url) {
        window.location.href = response.data.url;
      } else {
        setBorrowError("Failed to initiate payment.");
      }
    } catch (err) {
      setBorrowError(err.message || "Failed to borrow book.");
    } finally {
      setIsBorrowing(false);
    }
  };

  const handleReviewSubmitted = (review, isUpdate = false) => {
    setUserReview(review);
    if (isUpdate) {
      setReviews(reviews.map((r) => (r._id === review._id ? review : r)));
      setEditingReview(null);
    } else {
      setReviews([review, ...reviews]);
    }
    fetchBookDetails();
  };

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    try {
      await reviewService.deleteReview(reviewId);
      setReviews(reviews.filter((r) => r._id !== reviewId));
      setUserReview(null);
      setEditingReview(null);
      fetchBookDetails();
    } catch (err) {
      alert(err.message || "Failed to delete review.");
    }
  };

  const handleEditReview = (review) => {
    setEditingReview(review);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading)
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Loading book details...</p>
      </div>
    );

  if (error)
    return (
      <Container className="my-5">
        <Alert variant="danger">Error: {error}</Alert>
      </Container>
    );

  if (!book)
    return (
      <Container className="my-5">
        <Alert variant="info">Book not found.</Alert>
      </Container>
    );

  return (
    <Container className="my-5">
      <Card className="p-4 shadow-lg book-details-card">
        <Row>
          {/* === Book Cover === */}
          <Col md={4} className="text-center mb-4 mb-md-0">
            <Image
              src={
                book.coverImage
                  ? `${BASE_URL}/uploads/${book.coverImage}`
                  : "/images/default_cover.png"
              }
              alt={`Cover of ${book.title}`}
              style={{
                width: "100%",
                maxHeight: "300px",
                objectFit: "contain",
                borderRadius: "8px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              }}
              className="img-fluid"
            />
          </Col>

          {/* === Book Info === */}
          <Col md={8}>
            <h1 className="bookies-heading">{book.title}</h1>
            <h3 className="text-muted mb-4">by {book.author}</h3>

            <Row className="mb-4">
              <Col>
                <p className="fw-bold mb-1">ISBN:</p>
                <p>{book.isbn}</p>
              </Col>
              <Col>
                <p className="fw-bold mb-1">Genre:</p>
                <Badge bg="secondary" className="p-2">
                  {book.genre}
                </Badge>
              </Col>
              <Col>
                <p className="fw-bold mb-1">Rating:</p>
                <Badge bg="warning" className="p-2 text-dark">
                  {book.averageRating?.toFixed(1) || "N/A"} ★
                </Badge>
              </Col>
            </Row>

            <h4>Availability & Fees</h4>
            <div className="d-flex justify-content-start align-items-center mb-4 border-top pt-3">
              <h5
                className={`me-4 ${
                  isAvailable ? "text-success" : "text-danger"
                }`}
              >
                {isAvailable
                  ? "In Stock"
                  : "Out of Stock"} ({book.availableCopies} available)
              </h5>
              <h5 className="text-info">Fee: ${borrowFee.toFixed(2)} / Day</h5>
            </div>

            <p className="fw-bold mt-3">Summary:</p>
            <p className="text-justify">
              {book.description || "No description provided."}
            </p>

            {/* --- Borrow Section --- */}
            <div className="d-grid gap-2 mt-4">
              {borrowError && <Alert variant="danger">{borrowError}</Alert>}
              {!user && (
                <Alert variant="warning" className="text-center">
                  <Link to="/login" className="auth-link fw-bold">
                    Login
                  </Link>{" "}
                  to borrow this book.
                </Alert>
              )}
              {user && (
                <Button
                  variant="success"
                  size="lg"
                  onClick={handleBorrow}
                  disabled={!isAvailable || isBorrowing}
                  className="login-button"
                >
                  {isBorrowing
                    ? "Processing Request..."
                    : isAvailable
                    ? "Borrow Now"
                    : "Out of Stock"}
                </Button>
              )}
            </div>

            {/* --- Borrowing Records --- */}
            {user && (
              <div className="mt-5">
                <h4 className="mb-3 border-bottom pb-2">Borrowing Records</h4>
                {borrowRecords.length > 0 ? (
                  <Table bordered hover responsive>
                    <thead className="table-light">
                      <tr>
                        <th>Borrow Date</th>
                        <th>Return Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {borrowRecords.map((rec) => (
                        <tr key={rec._id}>
                          <td>{new Date(rec.borrowDate).toLocaleDateString()}</td>
                          <td>
                            {rec.returnDate
                              ? new Date(rec.returnDate).toLocaleDateString()
                              : "Not Returned"}
                          </td>
                          <td>
                            <Badge bg={rec.returned ? "success" : "warning"}>
                              {rec.returned ? "Returned" : "Borrowed"}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                ) : (
                  <p className="text-muted">
                    You currently have no borrowing records.
                  </p>
                )}
              </div>
            )}

            {/* --- Reviews Section --- */}
            <h3 className="mt-5 mb-4 border-bottom pb-2">
              User Reviews ({reviews.length})
            </h3>

            {user ? (
              <ReviewForm
                bookId={book._id}
                onReviewSubmitted={handleReviewSubmitted}
                existingReview={editingReview || userReview}
              />
            ) : (
              <Alert variant="info">
                <Link to="/login" className="auth-link fw-bold">
                  Login
                </Link>{" "}
                to submit a review.
              </Alert>
            )}

            {/* --- Existing Reviews --- */}
            <div className="mt-4">
              {reviews.length > 0 ? (
                reviews.map((review) => (
                  <Card key={review._id} className="mb-3 p-3 shadow-sm">
                    <div className="d-flex justify-content-between align-items-center">
                      <h6 className="fw-bold mb-0">
                        {review.user?.name ||
                          review.user?.email ||
                          "Anonymous User"}
                      </h6>
                      <span className="text-warning fw-bold">
                        {"★".repeat(review.rating)}
                        {"☆".repeat(5 - review.rating)}
                      </span>
                    </div>
                    <p className="text-muted small mt-1 mb-2">
                      Reviewed on{" "}
                      {new Date(review.createdAt).toLocaleDateString()}
                    </p>
                    <p>{review.comment}</p>

                    {/* Edit/Delete for owner */}
                    {user && review.user?._id === user._id && (
                      <div className="d-flex justify-content-end gap-2 mt-2">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => handleEditReview(review)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDeleteReview(review._id)}
                        >
                          Delete
                        </Button>
                      </div>
                    )}
                  </Card>
                ))
              ) : (
                <p className="text-muted">Be the first to review this book!</p>
              )}
            </div>
          </Col>
        </Row>
      </Card>
    </Container>
  );
};

export default BookDetails;
