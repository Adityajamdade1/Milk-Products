import React, { useState } from 'react';
import { Container, Row, Col, Carousel, Card } from 'react-bootstrap';
import './TestimonialsSection.css';

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      image: '/images/testimonial-1.jpg',
      name: 'John Smith',
      profession: 'Restaurant Owner',
      text: 'Dolores sed duo clita tempor justo dolor et stet lorem kasd labore dolore lorem ipsum. At lorem lorem magna ut et, nonumy et labore et tempor diam tempor erat.'
    },
    {
      id: 2,
      image: '/images/testimonial-2.jpg',
      name: 'Sarah Johnson',
      profession: 'Chef',
      text: 'Dolores sed duo clita tempor justo dolor et stet lorem kasd labore dolore lorem ipsum. At lorem lorem magna ut et, nonumy et labore et tempor diam tempor erat.'
    },
    {
      id: 3,
      image: '/images/testimonial-3.jpg',
      name: 'Mike Wilson',
      profession: 'Food Blogger',
      text: 'Dolores sed duo clita tempor justo dolor et stet lorem kasd labore dolore lorem ipsum. At lorem lorem magna ut et, nonumy et labore et tempor diam tempor erat.'
    },
    {
      id: 4,
      image: '/images/testimonial-4.jpg',
      name: 'Lisa Brown',
      profession: 'Nutritionist',
      text: 'Dolores sed duo clita tempor justo dolor et stet lorem kasd labore dolore lorem ipsum. At lorem lorem magna ut et, nonumy et labore et tempor diam tempor erat.'
    }
  ];

  const handleSelect = (selectedIndex) => {
    setActiveIndex(selectedIndex);
  };

  return (
    <section className="testimonials-section section-padding">
      <Container>
        <div className="text-center mx-auto pb-4" style={{ maxWidth: '500px' }} data-aos="fade-up" data-aos-delay="100">
          <p className="section-title bg-white text-center text-primary px-3 mb-3">
            Testimonial
          </p>
          <h1 className="mb-5">What People Say About Our Dairy Farm</h1>
        </div>
        
        <Row className="g-5 align-items-center">
          <Col lg={5} data-aos="fade-up" data-aos-delay="100">
            <div className="testimonial-images">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={testimonial.id}
                  className={`testimonial-image-item ${index === activeIndex ? 'active' : ''}`}
                >
                  <img 
                    className="img-fluid testimonial-image" 
                    src={testimonial.image} 
                    alt={testimonial.name}
                  />
                </div>
              ))}
            </div>
          </Col>
          
          <Col lg={7} data-aos="fade-up" data-aos-delay="500">
            <Carousel 
              activeIndex={activeIndex}
              onSelect={handleSelect}
              controls={true}
              indicators={false}
              interval={5000}
              className="testimonial-carousel"
            >
              {testimonials.map((testimonial) => (
                <Carousel.Item key={testimonial.id}>
                  <Card className="testimonial-card border-0 bg-transparent">
                    <Card.Body className="p-0">
                      <div className="testimonial-content">
                        <div className="testimonial-avatar mb-4">
                          <img 
                            className="img-fluid rounded-circle" 
                            src={testimonial.image} 
                            alt={testimonial.name}
                            style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                          />
                        </div>
                        <blockquote className="fs-5 mb-4 testimonial-text">
                          <i className="fas fa-quote-left text-primary me-3"></i>
                          {testimonial.text}
                          <i className="fas fa-quote-right text-primary ms-3"></i>
                        </blockquote>
                        <div className="testimonial-author">
                          <h5 className="mb-1 text-primary">{testimonial.name}</h5>
                          <span className="text-muted">{testimonial.profession}</span>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </Carousel.Item>
              ))}
            </Carousel>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default TestimonialsSection;
