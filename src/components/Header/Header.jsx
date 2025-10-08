import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import Cart from '../Cart/Cart';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      {/* Top Bar */}
      <div className="topbar bg-dark d-none d-lg-block">
        <Container fluid>
          <div className="row g-0">
            <div className="col-lg-6 ps-5 text-start">
              <div className="h-100 d-inline-flex align-items-center text-light">
                <span className="me-3">Follow Us:</span>
                <a className="btn btn-link text-light p-1" href="#" aria-label="Facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a className="btn btn-link text-light p-1" href="#" aria-label="Twitter">
                  <i className="fab fa-twitter"></i>
                </a>
                <a className="btn btn-link text-light p-1" href="#" aria-label="LinkedIn">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a className="btn btn-link text-light p-1" href="#" aria-label="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>
            <div className="col-lg-6 text-end">
              <div className="h-100 bg-secondary d-inline-flex align-items-center text-dark py-2 px-4">
                <span className="me-2 fw-semi-bold">
                  <i className="fa fa-phone-alt me-2"></i>Call Us:
                </span>
                <span>+012 345 6789</span>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Navigation */}
      <Navbar 
        expand="lg" 
        className={`navbar-custom sticky-top ${scrolled ? 'scrolled' : ''}`}
        variant="light"
      >
        <Container>
          <Navbar.Brand as={Link} to="/" className="navbar-brand-custom">
            <h1 className="m-0 text-primary">Milky</h1>
          </Navbar.Brand>
          
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link 
                as={Link} 
                to="/" 
                className={`nav-link-custom ${isActive('/') ? 'active' : ''}`}
              >
                Home
              </Nav.Link>
              <Nav.Link 
                as={Link} 
                to="/products" 
                className={`nav-link-custom ${isActive('/products') ? 'active' : ''}`}
              >
                Products
              </Nav.Link>
             
              
              <Nav.Link 
                as={Link} 
                to="/services" 
                className={`nav-link-custom ${isActive('/services') ? 'active' : ''}`}
              >
                Services
              </Nav.Link>
              
             
              
              <NavDropdown title="Pages" id="pages-dropdown" className="nav-dropdown-custom">
                <NavDropdown.Item as={Link} to="/gallery">
                  Gallery
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/team">
                  Our Team
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/testimonials">
                  Testimonials
                </NavDropdown.Item>
              </NavDropdown>
              
              <Nav.Link 
                as={Link} 
                to="/about" 
                className={`nav-link-custom ${isActive('/about') ? 'active' : ''}`}
              >
                About
              </Nav.Link>

              <Nav.Link 
                as={Link} 
                to="/contact" 
                className={`nav-link-custom ${isActive('/contact') ? 'active' : ''}`}
              >
                Contact
              </Nav.Link>
              
              <Nav.Link 
                as={Link} 
                to="/cart" 
                className={`nav-link-custom ${isActive('/cart') ? 'active' : ''} d-lg-none`}
              >
                <i className="fas fa-shopping-cart me-1"></i>
                Cart
              </Nav.Link>
            </Nav>
            
            <div className="navbar-actions d-flex align-items-center">
              <div className="search-section me-3 d-none d-lg-block">
                {/* <button 
                  type="button" 
                  className="btn btn-sm p-0 search-btn"
                  aria-label="Search"
                >
                  <i className="fa fa-search"></i>
                </button> */}
              </div>
              
              <div className="cart-section">
                <Cart />
              </div>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
