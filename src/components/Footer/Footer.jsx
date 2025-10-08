import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Our Services', path: '/services' },
    { name: 'Terms & Condition', path: '#' },
    { name: 'Support', path: '#' }
  ];

  const services = [
    { name: 'Animal Selection', path: '/services' },
    { name: 'Breeding & Veterinary', path: '/services' },
    { name: 'Care & Milking', path: '/services' },
    { name: 'Organic Products', path: '/products' },
    { name: 'Fresh Delivery', path: '#' }
  ];

  return (
    <footer className="footer bg-dark mt-5 py-5">
      <Container className="py-5">
        <Row className="g-5">
          {/* Company Info */}
          <Col lg={3} md={6}>
            <div className="footer-section">
              <h5 className="text-white mb-4">Our Office</h5>
              <div className="footer-contact">
                <p className="mb-2">
                  <i className="fa fa-map-marker-alt me-3"></i>
                  123 Street, New York, USA
                </p>
                <p className="mb-2">
                  <i className="fa fa-phone-alt me-3"></i>
                  +012 345 67890
                </p>
                <p className="mb-2">
                  <i className="fa fa-envelope me-3"></i>
                  info@example.com
                </p>
              </div>
              <div className="footer-social d-flex pt-3">
                <Button 
                  variant="secondary" 
                  className="btn-square rounded-circle me-2 social-btn"
                  size="sm"
                >
                  <i className="fab fa-twitter"></i>
                </Button>
                <Button 
                  variant="secondary" 
                  className="btn-square rounded-circle me-2 social-btn"
                  size="sm"
                >
                  <i className="fab fa-facebook-f"></i>
                </Button>
                <Button 
                  variant="secondary" 
                  className="btn-square rounded-circle me-2 social-btn"
                  size="sm"
                >
                  <i className="fab fa-youtube"></i>
                </Button>
                <Button 
                  variant="secondary" 
                  className="btn-square rounded-circle me-2 social-btn"
                  size="sm"
                >
                  <i className="fab fa-linkedin-in"></i>
                </Button>
              </div>
            </div>
          </Col>

          {/* Quick Links */}
          <Col lg={3} md={6}>
            <div className="footer-section">
              <h5 className="text-white mb-4">Quick Links</h5>
              <ul className="footer-links">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link to={link.path} className="footer-link">
                      <i className="bi bi-arrow-right me-2"></i>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Col>

          {/* Services */}
          <Col lg={3} md={6}>
            <div className="footer-section">
              <h5 className="text-white mb-4">Popular Services</h5>
              <ul className="footer-links">
                {services.map((service, index) => (
                  <li key={index}>
                    <Link to={service.path} className="footer-link">
                      <i className="bi bi-arrow-right me-2"></i>
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Col>

          {/* Newsletter */}
          <Col lg={3} md={6}>
            <div className="footer-section">
              <h5 className="text-white mb-4">Newsletter</h5>
              <p className="text-light mb-4">
                Subscribe to our newsletter to get the latest updates about our products and services.
              </p>
              <div className="newsletter-form">
                <div className="input-group">
                  <input 
                    type="email" 
                    className="form-control newsletter-input" 
                    placeholder="Your email"
                  />
                  <Button 
                    variant="primary" 
                    className="newsletter-btn"
                  >
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Copyright */}
      <Container>
        <div className="copyright">
          <Row>
            <Col md={6} className="text-center text-md-start mb-3 mb-md-0">
              <div className="copyright-text">
                &copy; {currentYear} <strong>Milky</strong>. All Rights Reserved.
              </div>
            </Col>
            <Col md={6} className="text-center text-md-end">
              <div className="footer-menu">
                <Link to="#" className="me-3">Privacy Policy</Link>
                <Link to="#" className="me-3">Terms of Use</Link>
                <Link to="#">FAQ</Link>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
