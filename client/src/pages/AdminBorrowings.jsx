import React, { useState, useEffect } from 'react';
import adminService from '../services/adminService';
import { useAuth } from '../context/AuthContext';
import { Table, Button, Alert, Spinner, Container } from 'react-bootstrap';

/**
 * @description Admin page for viewing and managing borrowing records
 * @returns {JSX.Element} The AdminBorrowings page component
 */
const AdminBorrowings = () => {
  const { user } = useAuth();
  const [borrowings, setBorrowings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const fetchBorrowings = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await adminService.getAllBorrowings();
      setBorrowings(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch borrowings.');
    } finally {
      setLoading(false);
    }
  };
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this borrowing record?')) return;
    try {
      await adminService.deleteBorrowing(id);
      fetchBorrowings();
    } catch (err) {
      setError(err.message || 'Failed to delete borrowing.');
    }
  };
  useEffect(() => {
    if (user && user.role === 'admin') {
      fetchBorrowings();
    }
  }, [user]);
  if (!user || user.role !== 'admin') {
    return <Alert variant="danger">Access denied. Admin privileges required.</Alert>;
  }
  if (loading) return <Spinner animation="border" className="d-block mx-auto mt-5" />;
  return (
    <Container className="mt-4">
      <h2>Borrowings Overview</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>User</th>
            <th>Book</th>
            <th>Borrow Date</th>
            <th>Return Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {borrowings.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center">No borrowings found.</td>
            </tr>
          ) : (
            borrowings.map(borrowing => (
              <tr key={borrowing._id}>
                <td>{borrowing.user?.name || borrowing.user?.email || 'N/A'}</td>
                <td>{borrowing.book?.title || 'N/A'}</td>
                <td>{new Date(borrowing.borrowDate).toLocaleDateString()}</td>
                <td>{borrowing.returnDate ? new Date(borrowing.returnDate).toLocaleDateString() : 'Not returned'}</td>
                <td>{borrowing.status || 'Unknown'}</td>
                <td>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(borrowing._id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </Container>
  );
};
export default AdminBorrowings;
