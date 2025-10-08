import React from 'react';
import TeamSection from '../../components/TeamSection/TeamSection';
import { Container, Row, Col } from 'react-bootstrap';

const Team = () => {
  return (
    <div className="team-page">
      {/* Page Header */}
      <div className="page-header bg-primary">
        <Container>
          <Row>
            <Col>
              <div className="page-header-content text-center text-white py-5">
                <h1 className="display-4 mb-3">Our Team</h1>
                <p className="lead">Meet our experienced and dedicated team members</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <TeamSection />
    </div>
  );
};

export default Team;
