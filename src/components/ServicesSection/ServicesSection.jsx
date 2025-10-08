import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import './ServicesSection.css';

const ServicesSection = () => {
  const services = [
    {
      id: 1,
      image: '/images/service-1.jpg',
      icon: '/images/service-1.jpg',
      title: 'Best Animal Selection',
      description: 'Erat ipsum justo amet duo et elitr dolor, est duo duo eos lorem sed diam stet diam sed stet.',
      delay: 100
    },
    {
      id: 2,
      image: '/images/service-2.jpg',
      icon: '/images/service-2.jpg',
      title: 'Breeding & Veterinary',
      description: 'Erat ipsum justo amet duo et elitr dolor, est duo duo eos lorem sed diam stet diam sed stet.',
      delay: 300
    },
    {
      id: 3,
      image: '/images/service-3.jpg',
      icon: '/images/service-3.jpg',
      title: 'Care & Milking',
      description: 'Erat ipsum justo amet duo et elitr dolor, est duo duo eos lorem sed diam stet diam sed stet.',
      delay: 500
    }
  ];

  return (
    <section className="services-section section-padding bg-light">
      <Container>
        <div className="text-center mx-auto pb-4" style={{ maxWidth: '500px' }} data-aos="fade-up" data-aos-delay="100">
          <p className="section-title bg-light text-center text-primary px-3 mb-3">
            Our Services
          </p>
          <h1 className="mb-5">Services That We Offer For Entrepreneurs</h1>
        </div>
        
        <Row className="gy-5 gx-4">
          {services.map((service) => (
            <Col 
              lg={4} 
              md={6} 
              key={service.id}
              data-aos="fade-up" 
              data-aos-delay={service.delay}
            >
              <div className="service-item h-100">
                <Card className="service-card h-100 border-0 shadow-sm">
                  <div className="service-image-container">
                    <Card.Img 
                      variant="top" 
                      src={service.image} 
                      alt={service.title}
                      className="service-image"
                    />
                    <div className="service-overlay">
                      <div className="service-icon">
                        <img 
                          src={service.icon} 
                          alt={service.title}
                          className="rounded-circle"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <Card.Body className="service-body p-4">
                    <Card.Title className="h5 mb-3 text-primary">
                      {service.title}
                    </Card.Title>
                    <Card.Text className="text-muted mb-4">
                      {service.description}
                    </Card.Text>
                    <Button 
                      variant="outline-primary" 
                      className="btn-square rounded-circle service-btn"
                      size="sm"
                    >
                      <i className="bi bi-chevron-double-right"></i>
                    </Button>
                  </Card.Body>
                </Card>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default ServicesSection;
