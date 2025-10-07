import React, { useEffect } from 'react';
import { Container, Alert, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useBorrowingRefresh } from '../context/BorrowingRefreshContext';
import api from '../services/api';

const StripeSuccess = () => {
  const { triggerRefresh } = useBorrowingRefresh();

  useEffect(() => {
    const createBorrowing = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const sessionId = urlParams.get('session_id');
      if (sessionId) {
        try {
          await api.post('/api/borrowings/borrow-from-stripe', { sessionId });
        } catch (error) {
          console.error('Error creating borrowing:', error);
        }
      }
    };
    createBorrowing();
    triggerRefresh();
  }, [triggerRefresh]);

  return (
    <Container className="my-5">
      <Alert variant="success">
        <Alert.Heading>Payment Successful!</Alert.Heading>
        <p>
          Thank you for your payment. Your borrowing request has been processed successfully.
        </p>
        <hr />
        <div className="d-flex justify-content-end">
          <Link to="/my-borrowings">
            <Button variant="success">Go to My Borrowings</Button>
          </Link>
        </div>
      </Alert>
    </Container>
  );
};

export default StripeSuccess;
