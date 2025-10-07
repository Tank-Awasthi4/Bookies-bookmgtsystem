import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import borrowingService from '../../services/borrowingService';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const BookCard = ({ book }) => {
    const { user, isAdmin } = useAuth();
    const isAvailable = book.availableCopies > 0;
    const borrowFee = book.borrowFee || 200;

const handleBorrow = async () => {
        if (!user) {
            toast.error('Please login to borrow books.');
            return;
        }
        if (isAdmin) {
            toast.error('Admins cannot borrow books.');
            return;
        }
        if (!isAvailable) {
            toast.error('Book is not available for borrowing.');
            return;
        }
        try {
            // Call Stripe checkout session API
            const response = await api.post('/api/stripe/create-checkout-session', {
                bookId: book._id,
                borrowFee: book.borrowFee || 200,
            });
            if (response.data.url) {
                window.location.href = response.data.url; // Redirect to Stripe Checkout
            } else {
                toast.error('Failed to initiate payment.');
            }
        } catch (error) {
            toast.error(error.message || 'Failed to borrow book.');
        }
    };

    const handleAddToCart = () => {
        toast.info('Add to Cart feature coming soon!');
    };

    const handlePurchase = () => {
        toast.info('Purchase feature coming soon!');
    };

    return (
        <>
        <Card className="h-100 shadow-sm book-card-custom">
            {book.coverImage && (
                <Card.Img
                    variant="top"
                    src={`http://localhost:5000/uploads/${book.coverImage}`}
                    alt={`${book.title} cover`}
                    style={{ height: '200px', objectFit: 'cover' }}
                />
            )}
            <Card.Body>
                <Card.Title className="text-truncate">{book.title}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">by {book.author}</Card.Subtitle>
                <div className="book-meta mt-3">
                    <p className="mb-1">
                        <span className="fw-bold">Genre:</span> {book.genre}
                    </p>
                    <p className="mb-1">
                        <span className={`ms-1 fw-bold ${isAvailable ? 'text-success' : 'text-danger'}`}>
                            {book.availableCopies}
                        </span>
                    </p>
                    <p className="mb-3">
                        <span className="fw-bold">Fee/Day:</span> ${borrowFee.toFixed(2)}
                    </p>
                </div>
            </Card.Body>
            <Card.Footer className="d-grid gap-2 bg-white border-0 pt-0">
                <Link to={`/books/${book._id}`}>
                    <Button variant="outline-secondary" size="sm" className="w-100 mb-2">
                        View Details
                    </Button>
                </Link>
                {!isAdmin && user && (
                  <>
                    <Button variant="primary" size="sm" className="w-100 mb-2" onClick={handleBorrow} disabled={!isAvailable}>
                        Borrow
                    </Button>
                    <Button variant="success" size="sm" className="w-100 mb-2" onClick={handleAddToCart}>
                        Add to Cart
                    </Button>
                    <Button variant="warning" size="sm" className="w-100" onClick={handlePurchase}>
                        Purchase
                    </Button>
                  </>
                )}
            </Card.Footer>
        </Card>
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
        </>
    )
}
export default BookCard;
