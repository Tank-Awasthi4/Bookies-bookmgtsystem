 import React from 'react';
import { Container, Alert, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const StripeCancel = () => {
  return (
    <Container className="my-5">
      <Alert variant="danger">
        <Alert.Heading>Payment Cancelled</Alert.Heading>
        <p>
          Your payment was cancelled. You can try borrowing the book again.
        </p>
        <hr />
        <div className="d-flex justify-content-end">
          <Link to="/">
            <Button variant="primary">Back to Home</Button>
          </Link>
        </div>
      </Alert>
    </Container>
  );
};

export default StripeCancel;
