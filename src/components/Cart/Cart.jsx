import React from 'react';
import { Dropdown, Button, Badge, ListGroup, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './Cart.css';

const Cart = () => {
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

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  return (
    <Dropdown align="end" className="cart-dropdown">
      <Dropdown.Toggle 
        variant="outline-primary" 
        id="cart-dropdown"
        className="cart-toggle position-relative"
      >
        <i className="fas fa-shopping-cart"></i>
        {totalItems > 0 && (
          <Badge 
            bg="danger" 
            className="position-absolute top-0 start-100 translate-middle cart-badge"
          >
            {totalItems}
          </Badge>
        )}
      </Dropdown.Toggle>

      <Dropdown.Menu className="cart-menu">
        <div className="cart-header p-3 border-bottom">
          <h6 className="mb-0">
            <i className="fas fa-shopping-cart me-2"></i>
            Shopping Cart ({totalItems} items)
          </h6>
        </div>

        <div className="cart-body">
          {items.length === 0 ? (
            <div className="empty-cart text-center p-4">
              <i className="fas fa-shopping-cart text-muted mb-3" style={{ fontSize: '3rem' }}></i>
              <p className="text-muted mb-0">Your cart is empty</p>
              <small className="text-muted">Add some products to get started</small>
            </div>
          ) : (
            <>
              <ListGroup variant="flush" className="cart-items">
                {items.map((item) => (
                  <ListGroup.Item key={item.id} className="cart-item p-3">
                    <Row className="align-items-center">
                      <Col xs={3}>
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="cart-item-image"
                        />
                      </Col>
                      <Col xs={6}>
                        <div className="cart-item-details">
                          <h6 className="cart-item-name mb-1">{item.name}</h6>
                          <p className="cart-item-price mb-1 text-primary fw-bold">
                            ${item.price.toFixed(2)}
                          </p>
                        </div>
                      </Col>
                      <Col xs={3}>
                        <div className="cart-item-controls">
                          <div className="quantity-controls mb-2">
                            <Button
                              variant="outline-secondary"
                              size="sm"
                              className="quantity-btn"
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            >
                              -
                            </Button>
                            <span className="quantity-display mx-2">{item.quantity}</span>
                            <Button
                              variant="outline-secondary"
                              size="sm"
                              className="quantity-btn"
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                            >
                              +
                            </Button>
                          </div>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            className="remove-btn"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <i className="fas fa-trash"></i>
                          </Button>
                        </div>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                ))}
              </ListGroup>

              <div className="cart-footer p-3 border-top">
                <div className="cart-total mb-3">
                  <Row>
                    <Col>
                      <strong>Total: ₹{totalPrice.toFixed(2)}</strong>
                    </Col>
                  </Row>
                </div>
                
                <div className="cart-actions">
                  <Row className="g-2">
                    <Col xs={12} className="mb-2">
                      <Button 
                        as={Link}
                        to="/cart"
                        variant="primary" 
                        size="sm" 
                        className="w-100"
                      >
                        <i className="fas fa-shopping-cart me-1"></i>
                        View Full Cart
                      </Button>
                    </Col>
                    <Col xs={6}>
                      <Button 
                        variant="outline-secondary" 
                        size="sm" 
                        className="w-100"
                        onClick={clearCart}
                      >
                        Clear Cart
                      </Button>
                    </Col>
                    <Col xs={6}>
                      <Button 
                        variant="success" 
                        size="sm" 
                        className="w-100"
                      >
                        Checkout
                      </Button>
                    </Col>
                  </Row>
                </div>
              </div>
            </>
          )}
        </div>
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default Cart;
