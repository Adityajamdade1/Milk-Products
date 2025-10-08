import React from 'react';
import GallerySection from '../../components/GallerySection/GallerySection';
import { Container, Row, Col } from 'react-bootstrap';

const Gallery = () => {
  return (
    <div className="gallery-page">
      {/* Page Header */}
      <div className="page-header bg-primary">
        <Container>
          <Row>
            <Col>
              <div className="page-header-content text-center text-white py-5">
                <h1 className="display-4 mb-3">Gallery</h1>
                <p className="lead">Explore our dairy farm through beautiful images</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <GallerySection />
    </div>
  );
};

export default Gallery;
