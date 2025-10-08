import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import './AboutSection.css';

const AboutSection = () => {
  return (
    <section className="about-section section-padding">
      <Container>
        <Row className="g-5 align-items-end">
          <Col lg={6}>
            <div className="about-images">
              <Row className="g-2">
                <Col xs={6} className="position-relative">
                  <div 
                    className="about-experience bg-secondary rounded d-flex flex-column justify-content-center align-items-center text-center p-4"
                    data-aos="fade-in" 
                    data-aos-delay="700"
                  >
                    <h1 className="display-1 mb-0 fw-bold">25</h1>
                    <small className="fs-5 fw-bold text-dark">Years Experience</small>
                  </div>
                </Col>
                <Col xs={6} data-aos="fade-in" data-aos-delay="100">
                  <img 
                    className="img-fluid rounded shadow" 
                    src="/images/service-1.jpg" 
                    alt="Dairy Service 1"
                  />
                </Col>
                <Col xs={6} data-aos="fade-in" data-aos-delay="300">
                  <img 
                    className="img-fluid rounded shadow" 
                    src="/images/service-2.jpg" 
                    alt="Dairy Service 2"
                  />
                </Col>
                <Col xs={6} data-aos="fade-in" data-aos-delay="500">
                  <img 
                    className="img-fluid rounded shadow" 
                    src="/images/service-3.jpg" 
                    alt="Dairy Service 3"
                  />
                </Col>
              </Row>
            </div>
          </Col>
          
          <Col lg={6} data-aos="fade-in" data-aos-delay="500">
            <div className="about-content">
              <p className="section-title bg-white text-start text-primary pe-3 mb-3">
                About Us
              </p>
              <h1 className="mb-4">Know About Our Dairy Farm & Our History</h1>
              <p className="mb-4 text-muted">
                Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. 
                Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet
              </p>
              
              <Row className="g-4 pt-2 mb-5">
                <Col sm={6}>
                  <div className="service-feature text-center">
                    <img 
                      className="img-fluid mb-4" 
                      src="/images/service.png" 
                      alt="Dedicated Services"
                      style={{ width: '60px', height: '60px' }}
                    />
                    <h5 className="mb-3 text-primary">Dedicated Services</h5>
                    <span className="text-muted">
                      Clita erat ipsum et lorem et sit, sed stet lorem sit clita
                    </span>
                  </div>
                </Col>
                <Col sm={6}>
                  <div className="service-feature text-center">
                    <img 
                      className="img-fluid mb-4" 
                      src="/images/product.png" 
                      alt="Organic Products"
                      style={{ width: '60px', height: '60px' }}
                    />
                    <h5 className="mb-3 text-primary">Organic Products</h5>
                    <span className="text-muted">
                      Clita erat ipsum et lorem et sit, sed stet lorem sit clita
                    </span>
                  </div>
                </Col>
              </Row>
              
              <Button 
                variant="secondary" 
                className="rounded-pill py-3 px-5"
                size="lg"
              >
                Explore More
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AboutSection;
