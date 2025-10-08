import React from 'react';
import { Container, Row, Col, Card, Button, Table, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './CartPage.css';

const CartPage = () => {
  const { 
    items, 
    getTotalItems, 
    getTotalPrice, 
    updateQuantity, 
    removeFromCart, 
    clearCart 
  } = useCart();

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();
  const shipping = totalPrice > 50 ? 0 : 5.99;
  const finalTotal = totalPrice + shipping;

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  return (
    <div className="cart-page">
      {/* Page Header */}
      <div className="page-header bg-primary">
        <Container>
          <Row>
            <Col>
              <div className="page-header-content text-center text-white py-5">
                <h1 className="display-4 mb-3">Shopping Cart</h1>
                <p className="lead">Review your selected dairy products</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Cart Content */}
      <section className="cart-content section-padding">
        <Container>
          {items.length === 0 ? (
            <Row className="justify-content-center">
              <Col lg={6} className="text-center">
                <div className="empty-cart-message">
                  <i className="fas fa-shopping-cart text-muted mb-4" style={{ fontSize: '5rem' }}></i>
                  <h3 className="mb-3">Your Cart is Empty</h3>
                  <p className="text-muted mb-4">
                    Looks like you haven't added any products to your cart yet.
                  </p>
                  <Button 
                    as={Link} 
                    to="/products" 
                    variant="primary" 
                    size="lg" 
                    className="rounded-pill px-5"
                  >
                    <i className="fas fa-shopping-bag me-2"></i>
                    Continue Shopping
                  </Button>
                </div>
              </Col>
            </Row>
          ) : (
            <Row>
              {/* Cart Items */}
              <Col lg={8}>
                <Card className="cart-items-card shadow-sm border-0">
                  <Card.Header className="bg-light">
                    <div className="d-flex justify-content-between align-items-center">
                      <h5 className="mb-0">Cart Items ({totalItems})</h5>
                      <Button 
                        variant="outline-danger" 
                        size="sm"
                        onClick={clearCart}
                      >
                        <i className="fas fa-trash me-1"></i>
                        Clear All
                      </Button>
                    </div>
                  </Card.Header>
                  
                  <Card.Body className="p-0">
                    <Table responsive className="cart-table mb-0">
                      <thead className="table-light">
                        <tr>
                          <th>Product</th>
                          <th>Price</th>
                          <th>Quantity</th>
                          <th>Total</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {items.map((item) => (
                          <tr key={item.id} className="cart-row">
                            <td>
                              <div className="d-flex align-items-center">
                                <img 
                                  src={item.image} 
                                  alt={item.name}
                                  className="cart-product-image me-3"
                                />
                                <div>
                                  <h6 className="mb-1">{item.name}</h6>
                                  <small className="text-muted">Fresh & Organic</small>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className="fw-bold text-primary">
                                ₹{item.price.toFixed(2)}
                              </span>
                            </td>
                            <td>
                              <div className="quantity-controls-table">
                                <Button
                                  variant="outline-secondary"
                                  size="sm"
                                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                >
                                  -
                                </Button>
                                <Form.Control
                                  type="number"
                                  value={item.quantity}
                                  onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value))}
                                  className="quantity-input mx-2"
                                  min="1"
                                />
                                <Button
                                  variant="outline-secondary"
                                  size="sm"
                                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                >
                                  +
                                </Button>
                              </div>
                            </td>
                            <td>
                              <span className="fw-bold">
                                ₹{(item.price * item.quantity).toFixed(2)}
                              </span>
                            </td>
                            <td>
                              <Button
                                variant="outline-danger"
                                size="sm"
                                onClick={() => removeFromCart(item.id)}
                              >
                                <i className="fas fa-times"></i>
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </Card.Body>
                </Card>

                <div className="cart-actions mt-4">
                  <Button 
                    as={Link} 
                    to="/products" 
                    variant="outline-primary"
                    className="me-3"
                  >
                    <i className="fas fa-arrow-left me-2"></i>
                    Continue Shopping
                  </Button>
                </div>
              </Col>

              {/* Order Summary */}
              <Col lg={4}>
                <Card className="order-summary-card shadow-sm border-0 sticky-top">
                  <Card.Header className="bg-primary text-white">
                  </Card.Header>
                  
                  <Card.Body>
                    <div className="summary-row d-flex justify-content-between mb-3">
                      <span>Subtotal ({totalItems} items):</span>
                      <span className="fw-bold">₹{totalPrice.toFixed(2)}</span>
                    </div>
                    
                    <div className="summary-row d-flex justify-content-between mb-3">
                      <span>Shipping:</span>
                      <span className="fw-bold">
                        {shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`}
                      </span>
                    </div>
                    
                    {totalPrice > 50 && (
                      <div className="shipping-notice bg-light p-2 mb-3 rounded">
                        <small className="text-success">
                          <i className="fas fa-check-circle me-1"></i>
                          You qualify for free shipping!
                        </small>
                      </div>
                    )}
                    
                    <hr />
                    
                    <div className="summary-row d-flex justify-content-between mb-4">
                      <span className="h5">Total:</span>
                      <span className="h5 text-primary fw-bold">₹{finalTotal.toFixed(2)}</span>
                    </div>
                    
                    <Button 
                      variant="primary" 
                      className="w-100 checkout-btn"
                    >
                      <i className="fas fa-credit-card me-2"></i>
                      Proceed to Checkout
                    </Button>
                    
                    <div className="secure-checkout mt-3 text-center">
                      <small className="text-muted">
                        <i className="fas fa-lock me-1"></i>
                        Secure 256-bit SSL encryption
                      </small>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          )}
        </Container>
      </section>
    </div>
  );
};

export default CartPage;
