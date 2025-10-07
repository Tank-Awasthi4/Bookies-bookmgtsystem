import React, { useState, useCallback } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Container, Form, Button, Card, Alert, Spinner, InputGroup } from 'react-bootstrap';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
const Login = () => {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(null);
  };
  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    if (!formData.email || !formData.password) {
      setError('Please enter both email and password.');
      setIsLoading(false);
      return;
    }
    try {
      await login(formData);
    } catch (err) {
      console.error('Login error:', err);
      const errorMessage = typeof err === 'string' ? err : (err?.message || 'An unexpected error occurred during login.');
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [formData, login]);
  if (user) {
    return <Navigate to={user.role === 'admin' ? "/admin/dashboard" : "/"} replace />;
  }
  return (
    <div className="login-page-container"> {/* Custom class for background/full height */}
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <Card className="login-card p-4 shadow-lg"> {/* Custom class for card styling */}
          <Card.Body>
            <div className="text-center mb-4">
              {/* Optional: Add a logo here */}
              {/* <img src={BookiesLogo} alt="Bookies Logo" className="login-logo mb-3" /> */}
              <h2 className="bookies-heading">Welcome to Bookies</h2> {/* Custom heading style */}
              <p className="text-muted">Your journey into books begins here.</p>
            </div>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label className="form-label-custom">Email address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="name@example.com"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  className="form-control-custom"
                />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Label className="form-label-custom">Password</Form.Label>
                <InputGroup>
                  <Form.Control
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                    className="form-control-custom"
                    autoComplete="current-password"
                  />
                  <Button
                    variant="outline-secondary"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                    className="password-toggle"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </Button>
                </InputGroup>
              </Form.Group>
              <div className="d-grid gap-2 mb-3">
                <Button variant="primary" type="submit" disabled={isLoading} className="login-button">
                  {isLoading ? (
                    <>
                      <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
                      <span className="ms-2">Logging In...</span>
                    </>
                  ) : (
                    'Login'
                  )}
                </Button>
              </div>
            </Form>
            <div className="w-100 text-center mt-3">
              Don't have an account? <Link to="/signup" className="auth-link">Sign Up</Link>
            </div>
            <div className="w-100 text-center mt-2">
              <Link to="/forgot-password" className="auth-link">Forgot Password?</Link>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};
export default Login;