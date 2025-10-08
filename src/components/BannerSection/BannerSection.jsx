import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import './BannerSection.css';

const BannerSection = () => {
  const bannerItems = [
    {
      id: 1,
      image: '/images/banner-1.jpg',
      title: 'We Sell Best Dairy Products',
      description: 'Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet',
      delay: 300
    },
    {
      id: 2,
      image: '/images/banner-2.jpg',
      title: 'We Deliver Fresh Milk Worldwide',
      description: 'Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet',
      delay: 500
    }
  ];

  return (
    <section className="banner-section my-5 py-5">
      <div className="banner-background">
        <Container className="py-5">
          <Row className="g-5">
            {bannerItems.map((item) => (
              <Col 
                lg={6} 
                key={item.id}
                data-aos="fade-in" 
                data-aos-delay={item.delay}
              >
                <div className="banner-item">
                  <Row className="g-4 align-items-center">
                    <Col sm={4}>
                      <div className="banner-image-container">
                        <img 
                          className="img-fluid rounded shadow" 
                          src={item.image} 
                          alt={item.title}
                        />
                      </div>
                    </Col>
                    <Col sm={8}>
                      <div className="banner-content">
                        <h2 className="text-white mb-3 banner-title">
                          {item.title}
                        </h2>
                        <p className="text-white mb-4 banner-description">
                          {item.description}
                        </p>
                        <Button 
                          variant="secondary" 
                          className="rounded-pill py-2 px-4 banner-btn"
                        >
                          Read More
                        </Button>
                      </div>
                    </Col>
                  </Row>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </section>
  );
};

export default BannerSection;
