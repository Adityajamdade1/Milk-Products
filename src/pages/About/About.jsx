import React from 'react';
import AboutSection from '../../components/AboutSection/AboutSection';
import FeaturesSection from '../../components/FeaturesSection/FeaturesSection';
import TeamSection from '../../components/TeamSection/TeamSection';
import { Container, Row, Col } from 'react-bootstrap';

const About = () => {
  return (
    <div className="about-page">
      {/* Page Header */}
      <div className="page-header bg-primary">
        <Container>
          <Row>
            <Col>
              <div className="page-header-content text-center text-white py-5">
                <h1 className="display-4 mb-3">About Us</h1>
                <p className="lead">Learn more about our dairy farm and our commitment to quality</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <AboutSection />
      <FeaturesSection />
      <TeamSection />
    </div>
  );
};

export default About;
