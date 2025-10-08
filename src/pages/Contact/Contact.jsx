import React from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import './Contact.css';

const Contact = () => {
  // Validation schema
  const schema = yup.object({
    name: yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
    email: yup.string().required('Email is required').email('Please enter a valid email'),
    subject: yup.string().required('Subject is required').min(5, 'Subject must be at least 5 characters'),
    message: yup.string().required('Message is required').min(10, 'Message must be at least 10 characters')
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Form data:', data);
      alert('Message sent successfully!');
      reset();
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Error sending message. Please try again.');
    }
  };

  const contactInfo = [
    {
      icon: 'fa-map-marker-alt',
      title: 'Address',
      details: ['123 Street, New York, USA', 'Dairy Farm Location']
    },
    {
      icon: 'fa-phone-alt',
      title: 'Call Us',
      details: ['+012 345 67890', '+012 345 67891']
    },
    {
      icon: 'fa-envelope',
      title: 'Mail Us',
      details: ['info@example.com', 'support@example.com']
    }
  ];

  return (
    <div className="contact-page">
      {/* Page Header */}
      <div className="page-header bg-primary">
        <Container>
          <Row>
            <Col>
              <div className="page-header-content text-center text-white py-5">
                <h1 className="display-4 mb-3">Contact Us</h1>
                <p className="lead">Get in touch with our dairy farm experts</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Contact Section */}
      <section className="contact-section section-padding">
        <Container>
          <Row className="g-5">
            {/* Contact Info */}
            <Col lg={4}>
              <div className="contact-info">
                <h3 className="mb-4">Get In Touch</h3>
                <p className="text-muted mb-4">
                  We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                </p>
                
                {contactInfo.map((info, index) => (
                  <Card key={index} className="contact-info-card mb-3 border-0 shadow-sm">
                    <Card.Body className="d-flex align-items-center p-4">
                      <div className="contact-icon me-3">
                        <i className={`fas ${info.icon} text-primary`}></i>
                      </div>
                      <div className="contact-details">
                        <h6 className="mb-1 text-primary">{info.title}</h6>
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="mb-0 text-muted small">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </Card.Body>
                  </Card>
                ))}

                {/* Social Links */}
                <div className="contact-social mt-4">
                  <h6 className="mb-3">Follow Us</h6>
                  <div className="social-links">
                    <Button variant="outline-primary" className="btn-square rounded-circle me-2" size="sm">
                      <i className="fab fa-facebook-f"></i>
                    </Button>
                    <Button variant="outline-primary" className="btn-square rounded-circle me-2" size="sm">
                      <i className="fab fa-twitter"></i>
                    </Button>
                    <Button variant="outline-primary" className="btn-square rounded-circle me-2" size="sm">
                      <i className="fab fa-instagram"></i>
                    </Button>
                    <Button variant="outline-primary" className="btn-square rounded-circle me-2" size="sm">
                      <i className="fab fa-linkedin-in"></i>
                    </Button>
                  </div>
                </div>
              </div>
            </Col>

            {/* Contact Form */}
            <Col lg={8}>
              <Card className="contact-form-card shadow-sm border-0">
                <Card.Body className="p-5">
                  <h3 className="mb-4">Send Message</h3>
                  
                  <Form onSubmit={handleSubmit(onSubmit)}>
                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Your Name *</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Enter your name"
                            {...register('name')}
                            isInvalid={!!errors.name}
                            className="form-control-custom"
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.name?.message}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Your Email *</Form.Label>
                          <Form.Control
                            type="email"
                            placeholder="Enter your email"
                            {...register('email')}
                            isInvalid={!!errors.email}
                            className="form-control-custom"
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.email?.message}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-3">
                      <Form.Label>Subject *</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter subject"
                        {...register('subject')}
                        isInvalid={!!errors.subject}
                        className="form-control-custom"
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.subject?.message}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label>Message *</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={5}
                        placeholder="Enter your message"
                        {...register('message')}
                        isInvalid={!!errors.message}
                        className="form-control-custom"
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.message?.message}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="rounded-pill px-5"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Sending...
                        </>
                      ) : (
                        'Send Message'
                      )}
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968482413!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes+Square!5e0!3m2!1sen!2sus!4v1510579767645"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Our Location"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Contact;
