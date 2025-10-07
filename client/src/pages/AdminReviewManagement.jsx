import React, { useState, useEffect } from 'react';
import adminService from '../services/adminService';
import { useAuth } from '../context/AuthContext';
import { Container, Table, Button, Alert, Spinner, Form } from 'react-bootstrap';

/**
 * @description Admin page for managing book reviews (approve, delete, filter)
 * @returns {JSX.Element} The AdminReviewManagement page component
 */
const AdminReviewManagement = () => {
  const [reviews, setReviews] = useState([]);
  const [filteredReviews, setFilteredReviews] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [showPendingOnly, setShowPendingOnly] = useState(true);
  const { user } = useAuth();
  useEffect(() => {
    fetchReviews();
  }, []);
  useEffect(() => {
    let filtered = reviews;
    if (showPendingOnly) {
      filtered = filtered.filter(review => !review.isApproved);
    }
    if (searchTerm) {
      filtered = filtered.filter(review =>
        review.comment.toLowerCase().includes(searchTerm.toLowerCase()) ||
        review.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        review.book?.title?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredReviews(filtered);
  }, [searchTerm, showPendingOnly, reviews]);
  const fetchReviews = async () => {
    if (!user || user.role !== 'admin') return;
    setLoading(true);
    try {
      const data = await adminService.getPendingReviews();
      setReviews(data);
      setFilteredReviews(data);
    } catch (error) {
      setMessage(`Error fetching reviews: ${error}`);
    } finally {
      setLoading(false);
    }
  };
  const handleApprove = async (id) => {
    if (!window.confirm('Approve this review?')) return;
    setLoading(true);
    try {
      await adminService.approveReview(id);
      setMessage('Review approved successfully!');
      fetchReviews();
    } catch (error) {
      setMessage(`Error approving review: ${error}`);
    } finally {
      setLoading(false);
    }
  };
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    setLoading(true);
    try {
      await adminService.deleteReview(id);
      setMessage('Review deleted successfully!');
      fetchReviews();
    } catch (error) {
      setMessage(`Error deleting review: ${error}`);
    } finally {
      setLoading(false);
    }
  };
  if (!user || user.role !== 'admin') {
    return <Alert variant="danger">Access denied. Admin privileges required.</Alert>;
  }
  return (
    <Container className="mt-4">
      <h2>Admin Review Management</h2>
      {message && (
        <Alert variant={message.includes('Error') ? 'danger' : 'success'} onClose={() => setMessage('')} dismissible>
          {message}
        </Alert>
      )}
      <div className="d-flex justify-content-between mb-3 align-items-center">
        <Form.Check
          type="switch"
          label="Show Pending Only"
          checked={showPendingOnly}
          onChange={(e) => setShowPendingOnly(e.target.checked)}
        />
        <Form.Control
          type="text"
          placeholder="Search reviews by comment, user, or book title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ maxWidth: '300px' }}
        />
      </div>
      {loading ? (
        <Spinner animation="border" />
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Book Title</th>
              <th>User</th>
              <th>Rating</th>
              <th>Comment</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredReviews.map((review) => (
              <tr key={review._id}>
                <td>{review.book?.title || 'N/A'}</td>
                <td>{review.user?.name || 'N/A'}</td>
                <td>{review.rating}/5</td>
                <td>{review.comment}</td>
                <td>
                  <span className={`badge ${review.isApproved ? 'bg-success' : 'bg-warning'}`}>
                    {review.isApproved ? 'Approved' : 'Pending'}
                  </span>
                </td>
                <td>
                  {!review.isApproved && (
                    <Button
                      variant="success"
                      size="sm"
                      className="me-2"
                      onClick={() => handleApprove(review._id)}
                      disabled={loading}
                    >
                      Approve
                    </Button>
                  )}
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(review._id)}
                    disabled={loading}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
      {filteredReviews.length === 0 && !loading && (
        <Alert variant="info">No reviews found matching the criteria.</Alert>
      )}
    </Container>
  );
};
export default AdminReviewManagement;
