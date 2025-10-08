import React, { useState } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useCart } from '../../context/CartContext';
import Toast from '../Toast/Toast';
import './ProductsSection.css';

const ProductsSection = () => {
  const { addToCart, getItemQuantity } = useCart();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  const products = [
    {
      id: 1,
      image: '/images/product-1.jpg',
      name: 'Pure Fresh Milk',
      price: 25.00,
      originalPrice: 35.00,
      delay: 100
    },
    {
      id: 2,
      image: '/images/gallery-3.jpg',
      name: 'Premium Cheese',
      price: 45.00,
      originalPrice: 55.00,
      delay: 200
    },
    {
      id: 3,
      image: '/images/product-4.jpg',
      name: 'Fresh Curd',
      price: 32.00,
      originalPrice: 42.00,
      delay: 300
    },
    {
      id: 4,
      image: '/images/service-1.jpg',
      name: 'Pure Ghee',
      price: 65.00,
      originalPrice: 75.00,
      delay: 400
    },
    {
      id: 5,
      image: '/images/service-2.jpg',
      name: 'Fresh Paneer',
      price: 40.00,
      originalPrice: 50.00,
      delay: 500
    },
    {
      id: 6,
      image: '/images/service-3.jpg',
      name: 'Mozzarella Cheese',
      price: 55.00,
      originalPrice: 65.00,
      delay: 600
    },
    {
      id: 7,
      image: '/images/gallery-1.jpg',
      name: 'Cottage Cheese',
      price: 35.00,
      originalPrice: 45.00,
      delay: 700
    },
    {
      id: 8,
      image: '/images/gallery-2.jpg',
      name: 'Desi Ghee',
      price: 75.00,
      originalPrice: 85.00,
      delay: 800
    },
    {
      id: 9,
      image: '/images/gallery-6.jpg',
      name: 'Lassi (Traditional)',
      price: 18.00,
      originalPrice: 25.00,
      delay: 900
    },
    {
      id: 10,
      image: '/images/gallery-7.jpg',
      name: 'Ice Cream',
      price: 15.00,
      originalPrice: 22.00,
      delay: 1000
    },
    {
      id: 11,
      image: '/images/gallery-8.jpg',
      name: 'Buttermilk',
      price: 12.00,
      originalPrice: 18.00,
      delay: 1100
    }
  ];

  const handleAddToCart = (product) => {
    addToCart(product);
    setToastMessage(`${product.name} added to cart!`);
    setShowToast(true);
  };

  return (
    <section className="products-section section-padding">
      <Container>
        <div className="text-center mx-auto pb-4" style={{ maxWidth: '500px' }} data-aos="fade-up" data-aos-delay="100">
          <p className="section-title bg-white text-center text-primary px-3 mb-3">
            Our Products
          </p>
          <h1 className="mb-5">Our Dairy Products For Healthy Living</h1>
        </div>
        
        <Row className="gx-4 gy-4">
          {products.map((product) => (
            <Col 
              sm={6}
              md={4} 
              lg={3} 
              xl={3} 
              key={product.id}
              className="mb-4"
              data-aos="fade-up" 
              data-aos-delay={product.delay}
            >
              <Card className="product-card h-100 border-0 shadow-sm">
                <div className="product-image-container position-relative">
                  <Card.Img 
                    variant="top" 
                    src={product.image} 
                    alt={product.name}
                    className="product-image"
                  />
                  <div className="product-overlay">
                    <Button 
                      variant="secondary" 
                      className="btn-square rounded-circle m-1 product-btn"
                      size="sm"
                      title="View Details"
                    >
                      <i className="bi bi-eye"></i>
                    </Button>
                    <Button 
                      variant="secondary" 
                      className="btn-square rounded-circle m-1 product-btn"
                      size="sm"
                      onClick={() => handleAddToCart(product)}
                      title="Add to Cart"
                    >
                      <i className="bi bi-cart-plus"></i>
                    </Button>
                  </div>
                </div>
                
                <Card.Body>
                  <Card.Title className="h5 mb-3">
                    <Card.Link href="#" className="text-decoration-none text-dark">
                      {product.name}
                    </Card.Link>
                  </Card.Title>
                  <div className="product-price">
                    <span className="current-price text-primary fw-bold me-2">
                      ₹{product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="original-price text-muted text-decoration-line-through">
                        ₹{product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <div className="product-actions">
                    {getItemQuantity(product.id) > 0 ? (
                      <Button 
                        variant="success" 
                        size="sm" 
                        className="add-to-cart-btn"
                      >
                        <i className="bi bi-check-circle me-1"></i>
                        Added ({getItemQuantity(product.id)}) - Add More
                      </Button>
                    ) : (
                      <Button 
                        variant="primary" 
                        size="sm" 
                        className="add-to-cart-btn"
                        onClick={() => handleAddToCart(product)}
                      >
                        <i className="bi bi-cart-plus me-1"></i>
                        Add to Cart
                      </Button>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
      
      {/* Toast Notification */}
      <Toast
        show={showToast}
        onClose={() => setShowToast(false)}
        title="Success!"
        message={toastMessage}
        variant="success"
      />
    </section>
  );
};

export default ProductsSection;
