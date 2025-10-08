import React from 'react';
import { Alert, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './CartSummary.css';

const CartSummary = () => {
  const { items, getTotalItems, getTotalPrice } = useCart();
  
  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  if (totalItems === 0) return null;

  return (
    <div className="cart-summary-sticky">
      <Alert variant="success" className="cart-summary-alert mb-0">
        <div className="d-flex justify-content-between align-items-center">
          <div className="cart-summary-info">
            <strong>
              <i className="fas fa-shopping-cart me-2"></i>
              {totalItems} item{totalItems > 1 ? 's' : ''} in cart
            </strong>
            <span className="ms-3 text-muted">
              Total: <strong className="text-success">${totalPrice.toFixed(2)}</strong>
            </span>
          </div>
          
          <div className="cart-summary-actions">
            <Button 
              as={Link}
              to="/cart"
              variant="success" 
              size="sm"
              className="cart-summary-btn"
            >
              View Cart
            </Button>
          </div>
        </div>
      </Alert>
    </div>
  );
};

export default CartSummary;
