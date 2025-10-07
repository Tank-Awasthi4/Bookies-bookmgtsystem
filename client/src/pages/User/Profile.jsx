import React, { useState } from 'react';
import { Container, Card, Row, Col, Button, Form, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import userService from '../../services/userService';

/**
 * @description User profile page component for viewing and updating user details and password
 * @returns {JSX.Element} The profile page component
 */
const Profile = () => {
  const { user, updateUser, logout } = useAuth(); 
  const [profileData, setProfileData] = useState({ name: user.name || '', email: user.email });
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileMessage, setProfileMessage] = useState(null);
  const [profileError, setProfileError] = useState(null);
  const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '' });
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState(null);
  const [passwordError, setPasswordError] = useState(null);
  if (!user) {
    return <Container className="my-5"><Alert variant="danger">Access Denied. Please log in.</Alert></Container>;
  }
  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
    setProfileError(null);
    setProfileMessage(null);
  };
  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    setPasswordError(null);
    setPasswordMessage(null);
  };
  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    setProfileError(null);
    setProfileMessage(null);
    try {
      const updatedUser = await userService.updateProfile(profileData);
      updateUser(updatedUser); 
      setProfileMessage('Profile updated successfully!');
    } catch (err) {
      setProfileError(err);
    } finally {
      setProfileLoading(false);
    }
  };
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword.length < 6) { 
        setPasswordError('New password must be at least 6 characters long.');
        return;
    }
    setPasswordLoading(true);
    setPasswordError(null);
    setPasswordMessage(null);
    try {
      const message = await userService.updatePassword(passwordData);
      setPasswordData({ currentPassword: '', newPassword: '' });
      setPasswordMessage(message);
    } catch (err) {
      setPasswordError(err);
    } finally {
      setPasswordLoading(false);
    }
  };
  return (
    <Container className="my-5">
      <h2 className="bookies-heading mb-4">My Account</h2>
      <Row>
        {/* === Column 1: Profile Details & Borrowings Link === */}
        <Col md={4} className="mb-4">
          <Card className="p-4 shadow-lg h-100">
            <div className="text-center">
              <div style={{ fontSize: '4rem', color: '#6a4c93' }}>👤</div>
              <h4 className="mt-3">{user.name || 'User'}</h4>
              <p className="text-muted">{user.role}</p>
              <hr />
              <Link to="/my-borrowings" className="d-block">
                <Button variant="info" className="w-100 mb-2">My Borrowings</Button>
              </Link>
              <Button variant="danger" className="w-100" onClick={logout}>Log Out</Button>
            </div>
          </Card>
        </Col>
        {/* === Column 2: Forms (Details & Password) === */}
        <Col md={8}>
          {/* 1. Profile Details Update */}
          <Card className="p-4 shadow-lg mb-4">
            <h4 className="border-bottom pb-2 mb-3">Update Profile Details</h4>
            {profileError && <Alert variant="danger">{profileError}</Alert>}
            {profileMessage && <Alert variant="success">{profileMessage}</Alert>}
            <Form onSubmit={handleProfileSubmit}>
              <Form.Group className="mb-3" controlId="profileName">
                <Form.Label>Name</Form.Label>
                <Form.Control 
                  type="text" 
                  name="name" 
                  value={profileData.name} 
                  onChange={handleProfileChange} 
                />
              </Form.Group>
              <Form.Group className="mb-3" controlId="profileEmail">
                <Form.Label>Email (Cannot be changed)</Form.Label>
                <Form.Control type="email" value={profileData.email} disabled />
              </Form.Group>
              <Button variant="primary" type="submit" disabled={profileLoading || profileData.name === user.name} className="login-button">
                {profileLoading ? 'Saving...' : 'Save Changes'}
              </Button>
            </Form>
          </Card>
          {/* 2. Change Password */}
          <Card className="p-4 shadow-lg">
            <h4 className="border-bottom pb-2 mb-3">Change Password</h4>
            {passwordError && <Alert variant="danger">{passwordError}</Alert>}
            {passwordMessage && <Alert variant="success">{passwordMessage}</Alert>}
            <Form onSubmit={handlePasswordSubmit}>
              <Form.Group className="mb-3" controlId="currentPassword">
                <Form.Label>Current Password</Form.Label>
                <Form.Control 
                  type="password" 
                  name="currentPassword" 
                  value={passwordData.currentPassword} 
                  onChange={handlePasswordChange} 
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3" controlId="newPassword">
                <Form.Label>New Password</Form.Label>
                <Form.Control 
                  type="password" 
                  name="newPassword" 
                  value={passwordData.newPassword} 
                  onChange={handlePasswordChange} 
                  required
                  minLength={6}
                />
              </Form.Group>
              <Button variant="warning" type="submit" disabled={passwordLoading}>
                {passwordLoading ? 'Updating...' : 'Update Password'}
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};
export default Profile;