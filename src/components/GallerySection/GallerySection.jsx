import React, { useState } from 'react';
import { Container, Row, Col, Modal } from 'react-bootstrap';
import './GallerySection.css';

const GallerySection = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');

  const galleryImages = [
    { id: 1, src: '/images/gallery-1.jpg', alt: 'Gallery Image 1', delay: 100 },
    { id: 2, src: '/images/gallery-2.jpg', alt: 'Gallery Image 2', delay: 300 },
    { id: 3, src: '/images/gallery-3.jpg', alt: 'Gallery Image 3', delay: 500 },
    { id: 4, src: '/images/gallery-4.jpg', alt: 'Gallery Image 4', delay: 700 },
    { id: 5, src: '/images/gallery-5.jpg', alt: 'Gallery Image 5', delay: 100 },
    { id: 6, src: '/images/gallery-6.jpg', alt: 'Gallery Image 6', delay: 300 },
    { id: 7, src: '/images/gallery-7.jpg', alt: 'Gallery Image 7', delay: 500 },
    { id: 8, src: '/images/gallery-8.jpg', alt: 'Gallery Image 8', delay: 700 }
  ];

  const handleImageClick = (imageSrc) => {
    setSelectedImage(imageSrc);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedImage('');
  };

  return (
    <section className="gallery-section py-5 px-0">
      <Container fluid className="px-0">
        <Row className="g-0">
          {[0, 1, 2, 3].map((colIndex) => (
            <Col 
              lg={3} 
              md={6} 
              key={colIndex}
              data-aos="fade-up" 
              data-aos-delay={galleryImages[colIndex * 2]?.delay}
            >
              <Row className="g-0">
                {galleryImages.slice(colIndex * 2, colIndex * 2 + 2).map((image) => (
                  <Col xs={12} key={image.id}>
                    <div 
                      className="gallery-item"
                      onClick={() => handleImageClick(image.src)}
                    >
                      <img 
                        className="img-fluid gallery-image" 
                        src={image.src} 
                        alt={image.alt}
                      />
                      <div className="gallery-overlay">
                        <div className="gallery-icon">
                          <i className="fas fa-search-plus"></i>
                        </div>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Lightbox Modal */}
      <Modal 
        show={showModal} 
        onHide={handleCloseModal} 
        centered 
        size="lg"
        className="gallery-modal"
      >
        <Modal.Header closeButton className="border-0">
        </Modal.Header>
        <Modal.Body className="p-0">
          <img 
            src={selectedImage} 
            alt="Gallery" 
            className="img-fluid w-100"
          />
        </Modal.Body>
      </Modal>
    </section>
  );
};

export default GallerySection;
