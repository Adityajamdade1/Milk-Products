import React from 'react';
import { Carousel, Container, Row, Col, Button } from 'react-bootstrap';
import './HeroCarousel.css';

const HeroCarousel = () => {
  const carouselItems = [
    {
      id: 1,
      image: '/images/carousel-1.jpg',
      subtitle: 'Welcome to our dairy farm',
      title: 'The Farm of Dairy products',
      buttonText: 'Explore More',
      alignment: 'start'
    },
    {
      id: 2,
      image: '/images/carousel-2.jpg',
      subtitle: 'Welcome to our dairy farm',
      title: 'Best Organic Dairy Products',
      buttonText: 'Explore More',
      alignment: 'end'
    }
  ];

  return (
    <div className="hero-carousel-container">
      <Carousel 
        id="heroCarousel" 
        className="hero-carousel"
        controls={true}
        indicators={true}
        fade={true}
        interval={5000}
      >
        {carouselItems.map((item) => (
          <Carousel.Item key={item.id} className="carousel-item-custom">
            <div 
              className="carousel-image"
              style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${item.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '100vh',
                minHeight: '600px'
              }}
            >
              <Container className="h-100">
                <Row className={`h-100 justify-content-${item.alignment} align-items-center`}>
                  <Col lg={8} className={`text-${item.alignment}`}>
                    <div className="carousel-content" data-aos="fade-up" data-aos-delay="200">
                      <p className="fs-4 text-white mb-3 subtitle">
                        {item.subtitle}
                      </p>
                      <h1 className="display-1 text-white mb-5 hero-title">
                        {item.title}
                      </h1>
                      <Button 
                        variant="secondary" 
                        size="lg" 
                        className="rounded-pill px-5 py-3 hero-btn"
                      >
                        {item.buttonText}
                      </Button>
                    </div>
                  </Col>
                </Row>
              </Container>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
};

export default HeroCarousel;
