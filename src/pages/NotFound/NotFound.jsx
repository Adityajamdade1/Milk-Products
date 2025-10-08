import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found-page">
      <Container>
        <Row className="justify-content-center align-items-center min-vh-100">
          <Col lg={8} className="text-center">
            <div className="not-found-content">
              <div className="error-code mb-4">
                <h1 className="display-1 fw-bold text-primary">404</h1>
              </div>
              
              <div className="error-message mb-4">
                <h2 className="mb-3">Oops! Page Not Found</h2>
                <p className="text-muted fs-5 mb-4">
                  The page you are looking for might have been removed, 
                  had its name changed, or is temporarily unavailable.
                </p>
              </div>
              
              <div className="error-actions">
                <Button 
                  as={Link} 
                  to="/" 
                  variant="primary" 
                  size="lg" 
                  className="rounded-pill px-5 me-3 mb-3"
                >
                  <i className="fas fa-home me-2"></i>
                  Go Home
                </Button>
                <Button 
                  as={Link} 
                  to="/contact" 
                  variant="outline-primary" 
                  size="lg" 
                  className="rounded-pill px-5 mb-3"
                >
                  <i className="fas fa-envelope me-2"></i>
                  Contact Us
                </Button>
              </div>
              
              <div className="error-illustration mt-5">
                <img 
                  src="/images/404-illustration.svg" 
                  alt="404 Error" 
                  className="img-fluid"
                  style={{ maxWidth: '400px' }}
                />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default NotFound;
