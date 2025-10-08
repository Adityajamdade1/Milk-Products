import React, { useState, useEffect } from 'react';
import { Toast as BootstrapToast, ToastContainer } from 'react-bootstrap';
import './Toast.css';

const Toast = ({ show, onClose, title, message, variant = 'success' }) => {
  return (
    <ToastContainer position="top-end" className="toast-container">
      <BootstrapToast 
        show={show} 
        onClose={onClose} 
        delay={3000} 
        autohide
        className={`custom-toast toast-${variant}`}
      >
        <BootstrapToast.Header>
          <div className="toast-icon me-2">
            {variant === 'success' && <i className="fas fa-check-circle text-success"></i>}
            {variant === 'error' && <i className="fas fa-exclamation-circle text-danger"></i>}
            {variant === 'info' && <i className="fas fa-info-circle text-info"></i>}
          </div>
          <strong className="me-auto">{title}</strong>
        </BootstrapToast.Header>
        <BootstrapToast.Body>
          {message}
        </BootstrapToast.Body>
      </BootstrapToast>
    </ToastContainer>
  );
};

export default Toast;
