import React from 'react';
import ServicesSection from '../../components/ServicesSection/ServicesSection';
import FeaturesSection from '../../components/FeaturesSection/FeaturesSection';
import { Container, Row, Col } from 'react-bootstrap';

const Services = () => {
  return (
    <div className="services-page">
      {/* Page Header */}
      <div className="page-header bg-primary">
        <Container>
          <Row>
            <Col>
              <div className="page-header-content text-center text-white py-5">
                <h1 className="display-4 mb-3">Our Services</h1>
                <p className="lead">Comprehensive dairy farm services for entrepreneurs</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <ServicesSection />
      <FeaturesSection />
    </div>
  );
};

export default Services;
