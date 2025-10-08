import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import './FeaturesSection.css';

const FeaturesSection = () => {
  const [counters, setCounters] = useState({
    experience: 0,
    awards: 0,
    animals: 0,
    clients: 0
  });

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          animateCounters();
        }
      },
      { threshold: 0.5 }
    );

    const section = document.querySelector('.features-section');
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, [isVisible]);

  const animateCounters = () => {
    const targets = {
      experience: 25,
      awards: 183,
      animals: 2619,
      clients: 51940
    };

    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;

    Object.keys(targets).forEach(key => {
      let current = 0;
      const increment = targets[key] / steps;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= targets[key]) {
          current = targets[key];
          clearInterval(timer);
        }
        
        setCounters(prev => ({
          ...prev,
          [key]: Math.floor(current)
        }));
      }, stepDuration);
    });
  };

  const features = [
    {
      icon: '/images/experience.png',
      count: counters.experience,
      label: 'Years Experience',
      bgClass: 'bg-primary',
      textClass: 'text-white'
    },
    {
      icon: '/images/award.png',
      count: counters.awards,
      label: 'Award Winning',
      bgClass: 'bg-secondary',
      textClass: 'text-dark'
    },
    {
      icon: '/images/animal.png',
      count: counters.animals,
      label: 'Total Animals',
      bgClass: 'bg-secondary',
      textClass: 'text-dark'
    },
    {
      icon: '/images/client.png',
      count: counters.clients,
      label: 'Happy Clients',
      bgClass: 'bg-primary',
      textClass: 'text-white'
    }
  ];

  return (
    <section className="features-section section-padding">
      <Container>
        <Row className="g-5 align-items-center">
          <Col lg={6} data-aos="fade-up" data-aos-delay="100">
            <div className="features-content">
              <p className="section-title bg-white text-start text-primary pe-3 mb-3">
                Why Us!
              </p>
              <h1 className="mb-4">Few Reasons Why People Choosing Us!</h1>
              <p className="mb-4 text-muted">
                Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. 
                Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet
              </p>
              
              <div className="features-list mb-4">
                <div className="feature-item d-flex align-items-center mb-3">
                  <i className="fa fa-check text-primary me-3 fs-5"></i>
                  <span>Justo magna erat amet</span>
                </div>
                <div className="feature-item d-flex align-items-center mb-3">
                  <i className="fa fa-check text-primary me-3 fs-5"></i>
                  <span>Aliqu diam amet diam et eos</span>
                </div>
                <div className="feature-item d-flex align-items-center mb-3">
                  <i className="fa fa-check text-primary me-3 fs-5"></i>
                  <span>Clita erat ipsum et lorem et sit</span>
                </div>
              </div>
              
              <Button 
                variant="secondary" 
                className="rounded-pill py-3 px-5"
                size="lg"
              >
                Explore More
              </Button>
            </div>
          </Col>
          
          <Col lg={6}>
            <div className="features-stats rounded overflow-hidden">
              <Row className="g-0">
                {features.map((feature, index) => (
                  <Col 
                    sm={6} 
                    key={index}
                    data-aos="fade-in" 
                    data-aos-delay={100 + (index * 200)}
                  >
                    <div className={`text-center py-5 px-4 ${feature.bgClass} feature-stat-card`}>
                      <img 
                        className="img-fluid mb-4" 
                        src={feature.icon} 
                        alt={feature.label}
                        style={{ width: '60px', height: '60px' }}
                      />
                      <h1 className={`display-6 mb-2 ${feature.textClass} counter-number`}>
                        {feature.count.toLocaleString()}
                      </h1>
                      <span className={`fs-5 fw-semi-bold ${feature.textClass === 'text-white' ? 'text-secondary' : 'text-primary'}`}>
                        {feature.label}
                      </span>
                    </div>
                  </Col>
                ))}
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default FeaturesSection;
