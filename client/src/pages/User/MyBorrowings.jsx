import React, { useState, useEffect, useCallback } from 'react';
import { Container, Alert, Spinner, Table, Button } from 'react-bootstrap';
import borrowingService from '../../services/borrowingService'; // Assuming this path
import { useAuth } from '../../context/AuthContext'; // Assuming this path
import { useBorrowingRefresh } from '../../context/BorrowingRefreshContext'; // Assuming this path

const MyBorrowings = () => {
  const { user } = useAuth();
  const [borrowings, setBorrowings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // returningId stores the item's _id or transactionId to track loading state for a specific button
  const [returningId, setReturningId] = useState(null); 
  const { refreshFlag } = useBorrowingRefresh();

  const fetchBorrowings = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await borrowingService.getUserBorrowings();
      // Adjusting to handle different response structures
      const data = result.data?.data || result.data || result; 
      setBorrowings(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Failed to fetch borrowings');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Fetch borrowings whenever the component mounts or the refresh flag changes
    fetchBorrowings();
  }, [fetchBorrowings, refreshFlag]);

  const handleReturn = async (transactionId, mongoId) => {
    if (!window.confirm('Are you sure you want to return this book?')) return;
    
    // Set loading state using the MongoDB _id for UI tracking
    setReturningId(mongoId); 
    
    try {
      // The API expects the unique transactionId string, not the MongoDB _id
      await borrowingService.returnBook(transactionId);
      alert('Book returned successfully!');
      // Refresh the list after successful return
      fetchBorrowings(); 
    } catch (err) {
      alert(err || 'Failed to return book');
    } finally {
      setReturningId(null);
    }
  };

  if (loading) return <Container className="py-5 text-center"><Spinner animation="border" variant="primary" /><p className="mt-2">Loading borrowings...</p></Container>;
  if (error) return <Container className="my-5"><Alert variant="danger">Error: {error}</Alert></Container>;
  if (!user) return <Container className="my-5"><Alert variant="warning">Please log in to view your borrowings.</Alert></Container>;

  return (
    <Container className="my-5">
      <h2 className="bookies-heading mb-4">My Borrowing History</h2>
      {borrowings.length === 0 ? (
        <Alert variant="info">You currently have no borrowing records.</Alert>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Book Title</th>
              <th>Borrowed Date</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Late Fee</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {borrowings.map((item) => (
              <tr key={item._id}>
                <td>{item.book?.title || 'Unknown Book'}</td>
                <td>{new Date(item.borrowDate).toLocaleDateString()}</td>
                <td>{new Date(item.dueDate).toLocaleDateString()}</td>
                <td>
                  <span className={`fw-bold text-${item.status === 'returned' ? 'success' : item.status === 'overdue' ? 'danger' : 'warning'}`}>
                    {item.status === 'returned' ? 'Returned' : item.status === 'overdue' ? 'Overdue' : 'Active'}
                  </span>
                </td>
                <td>${item.lateFee?.toFixed(2) || '0.00'}</td> {/* Display late fee */}
                <td>
                  {item.status !== 'returned' && (
                    <Button
                      variant="success"
                      size="sm"
                      // Pass both the unique transactionId (for API) and _id (for UI)
                      onClick={() => handleReturn(item.transactionId, item._id)}
                      disabled={returningId === item._id} 
                    >
                      {returningId === item._id ? 'Returning...' : 'Return Book'}
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default MyBorrowings;