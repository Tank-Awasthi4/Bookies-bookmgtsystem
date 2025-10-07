import React, { useState, useEffect } from 'react';
import adminService from '../services/adminService';
import { useAuth } from '../context/AuthContext';
import { Table, Button, Alert, Spinner, Container } from 'react-bootstrap';

/**
 * @description Admin page for managing users (view, delete)
 * @returns {JSX.Element} The AdminUserManagement page component
 */
const AdminUserManagement = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await adminService.getAllUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch users.');
    } finally {
      setLoading(false);
    }
  };
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await adminService.deleteUser(id);
      fetchUsers();
    } catch (err) {
      setError(err.message || 'Failed to delete user.');
    }
  };
  useEffect(() => {
    if (user && user.role === 'admin') {
      fetchUsers();
    }
  }, [user]);
  if (!user || user.role !== 'admin') {
    return <Alert variant="danger">Access denied. Admin privileges required.</Alert>;
  }
  if (loading) return <Spinner animation="border" className="d-block mx-auto mt-5" />;
  return (
    <Container className="mt-4">
      <h2>User Management</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center">No users found.</td>
            </tr>
          ) : (
            users.map(user => (
              <tr key={user._id}>
                <td>{user.name || 'N/A'}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(user._id)}>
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
export default AdminUserManagement;
