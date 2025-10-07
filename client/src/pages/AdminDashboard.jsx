import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import adminService from '../services/adminService';
import { Container, Row, Col, Card, Button, Alert, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalBooks: 0,
    pendingReviews: 0,
    totalUsers: 0,
    totalBorrowings: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      setError('Access denied. Admin privileges required.');
      setLoading(false);
      return;
    }
    fetchStats();
  }, [user]);
  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const books = await adminService.getAllBooks();
      const totalBooks = books.length;
      const pendingReviews = await adminService.getPendingReviews();
      const pendingReviewsCount = pendingReviews.length;
      const users = await adminService.getAllUsers();
      const totalUsers = users.length;
      const borrowings = await adminService.getAllBorrowings();
      const totalBorrowings = borrowings.length;
      setStats({ totalBooks, pendingReviews: pendingReviewsCount, totalUsers, totalBorrowings });
    } catch (err) {
      console.error('Error fetching dashboard stats:', err);
      setError(`Error loading dashboard stats: ${err.message || JSON.stringify(err)}`);
    } finally {
      setLoading(false);
    }
  };
  if (!user || user.role !== 'admin') {
    return <Alert variant="danger">Access denied. Admin privileges required.</Alert>;
  }
  if (loading) {
    return <Spinner animation="border" className="d-block mx-auto mt-5" />;
  }
  return (
    <Container className="mt-4">
      <Row>
        <Col md={12}>
          <h2>Admin Dashboard</h2>
          {error && <Alert variant="danger">{error}</Alert>}
        </Col>
      </Row>
      {/* Stats Cards */}
      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Total Books</Card.Title>
              <Card.Text className="display-4">{stats.totalBooks}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Pending Reviews</Card.Title>
              <Card.Text className="display-4">{stats.pendingReviews}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Total Users</Card.Title>
              <Card.Text className="display-4">{stats.totalUsers}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Total Borrowings</Card.Title>
              <Card.Text className="display-4">{stats.totalBorrowings}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      {/* Quick Actions */}
      <Row>
        <Col md={12}>
          <h4>Quick Actions</h4>
          <Row>
            <Col md={3}>
              <Card>
                <Card.Body className="text-center">
                  <Card.Title>Manage Books</Card.Title>
                  <Button as={Link} to="/admin/books" variant="primary" className="w-100 mt-2">
                    Go to Books
                  </Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card>
                <Card.Body className="text-center">
                  <Card.Title>Manage Reviews</Card.Title>
                  <Button as={Link} to="/admin/reviews" variant="success" className="w-100 mt-2">
                    Go to Reviews
                  </Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card>
                <Card.Body className="text-center">
                  <Card.Title>User Management</Card.Title>
                  <Button as={Link} to="/admin/users" variant="info" className="w-100 mt-2">
                    Go to Users
                  </Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card>
                <Card.Body className="text-center">
                  <Card.Title>Borrowings Overview</Card.Title>
                  <Button as={Link} to="/admin/borrowings" variant="warning" className="w-100 mt-2">
                    Go to Borrowings
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
      <Row className="mt-4">
        <Col md={12}>
          <Button variant="secondary" onClick={fetchStats} disabled={loading}>
            Refresh Stats
          </Button>
        </Col>
      </Row>
    </Container>
  );
};
export default AdminDashboard;
