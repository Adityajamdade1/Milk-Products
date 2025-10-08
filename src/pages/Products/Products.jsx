import React from 'react';
import ProductsSection from '../../components/ProductsSection/ProductsSection';
import { Container, Row, Col } from 'react-bootstrap';

const Products = () => {
  return (
    <div className="products-page">
      {/* Page Header */}
      <div className="page-header bg-primary">
        <Container>
          <Row>
            <Col>
              <div className="page-header-content text-center text-white py-5">
                <h1 className="display-4 mb-3">Our Products</h1>
                <p className="lead">Fresh and organic dairy products for healthy living</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <ProductsSection />
    </div>
  );
};

export default Products;
