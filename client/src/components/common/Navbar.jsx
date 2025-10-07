import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
const AppNavbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  return (
    <Navbar bg="light" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <h4 className="bookies-heading m-0">📚 Bookies</h4>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/books">Catalog</Nav.Link>
            {/* Conditional Admin Link */}
            {isAdmin && (
              <Nav.Link as={Link} to="/admin/dashboard" className="text-danger fw-bold">Admin</Nav.Link>
            )}
            {/* Conditional User Profile Link */}
            {user && (
              <Nav.Link as={Link} to="/profile">My Profile</Nav.Link>
            )}
          </Nav>
          <Nav>
            <Button
              variant="outline-secondary"
              onClick={toggleTheme}
              size="sm"
              className="me-3"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </Button>
            {user ? (
              <>
                <Navbar.Text className="me-3 fw-bold text-dark">
                  Welcome, {user.name || user.email}
                </Navbar.Text>
                <Button
                  variant="outline-danger"
                  onClick={logout}
                  size="sm"
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button as={Link} to="/login" variant="primary" className="me-2 login-button">
                  Login
                </Button>
                <Button as={Link} to="/signup" variant="outline-primary" className="auth-link">
                  Sign Up
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
export default AppNavbar;