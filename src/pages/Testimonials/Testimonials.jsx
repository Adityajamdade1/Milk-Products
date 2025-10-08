import React from 'react';
import TestimonialsSection from '../../components/TestimonialsSection/TestimonialsSection';
import { Container, Row, Col } from 'react-bootstrap';

const Testimonials = () => {
  return (
    <div className="testimonials-page">
      {/* Page Header */}
      <div className="page-header bg-primary">
        <Container>
          <Row>
            <Col>
              <div className="page-header-content text-center text-white py-5">
                <h1 className="display-4 mb-3">Testimonials</h1>
                <p className="lead">What our customers say about our dairy products</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <TestimonialsSection />
    </div>
  );
};

export default Testimonials;
