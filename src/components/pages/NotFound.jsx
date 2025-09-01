import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button } from 'react-bootstrap';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Container fluid className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <Row>
        <Col className="text-center">
          <h1 className="display-1 text-danger fw-bold">404</h1>
          <h3 className="mb-3">Oops! Page not found</h3>
          <p className="mb-4 text-muted">The page you’re looking for doesn’t exist or has been moved.</p>
          <Button variant="primary" onClick={() => navigate('/dashboard')}>
            Go to Dashboard
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default NotFound;
