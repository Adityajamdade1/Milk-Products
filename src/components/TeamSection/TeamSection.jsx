import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import './TeamSection.css';

const TeamSection = () => {
  const teamMembers = [
    {
      id: 1,
      image: '/images/team-1.jpg',
      name: 'Sumit Patil',
      position: 'Founder',
      social: {
        facebook: '#',
        twitter: '#',
        instagram: '#'
      },
      delay: 100
    },
    {
      id: 2,
      image: '/images/team-2.jpg',
      name: 'Rajesh Singh',
      position: 'Veterinarian',
      social: {
        facebook: '#',
        twitter: '#',
        instagram: '#'
      },
      delay: 300
    },
    {
      id: 3,
      image: '/images/team-3.jpg',
      name: 'Ram Thorat',
      position: 'Farmer',
      social: {
        facebook: '#',
        twitter: '#',
        instagram: '#'
      },
      delay: 500
    }
  ];

  return (
    <section className="team-section section-padding bg-light">
      <Container>
        <div className="text-center mx-auto pb-4" style={{ maxWidth: '500px' }} data-aos="fade-up" data-aos-delay="100">
          <p className="section-title bg-light text-center text-primary px-3 mb-3">
            Our Team
          </p>
          <h1 className="mb-5">Experienced Team Members</h1>
        </div>
        
        <Row className="g-4">
          {teamMembers.map((member) => (
            <Col 
              lg={4} 
              md={6} 
              key={member.id}
              data-aos="fade-up" 
              data-aos-delay={member.delay}
            >
              <Card className="team-card border-0 shadow-sm">
                <div className="team-image-container">
                  <Card.Img 
                    variant="top" 
                    src={member.image} 
                    alt={member.name}
                    className="team-image"
                  />
                  <div className="team-overlay">
                    <div className="team-social">
                      <Button 
                        variant="outline-light" 
                        className="btn-square rounded-circle mx-1 social-btn"
                        size="sm"
                      >
                        <i className="fab fa-facebook-f"></i>
                      </Button>
                      <Button 
                        variant="outline-light" 
                        className="btn-square rounded-circle mx-1 social-btn"
                        size="sm"
                      >
                        <i className="fab fa-twitter"></i>
                      </Button>
                      <Button 
                        variant="outline-light" 
                        className="btn-square rounded-circle mx-1 social-btn"
                        size="sm"
                      >
                        <i className="fab fa-instagram"></i>
                      </Button>
                    </div>
                  </div>
                </div>
                
                <Card.Body className="text-center p-4">
                  <Card.Title className="h5 mb-2 text-dark">
                    {member.name}
                  </Card.Title>
                  <Card.Text className="text-primary fw-medium">
                    {member.position}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default TeamSection;
