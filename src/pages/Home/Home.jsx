import React from 'react';
import HeroCarousel from '../../components/HeroCarousel/HeroCarousel';
import AboutSection from '../../components/AboutSection/AboutSection';
import FeaturesSection from '../../components/FeaturesSection/FeaturesSection';
import BannerSection from '../../components/BannerSection/BannerSection';
import ServicesSection from '../../components/ServicesSection/ServicesSection';
import GallerySection from '../../components/GallerySection/GallerySection';
import ProductsSection from '../../components/ProductsSection/ProductsSection';
import TeamSection from '../../components/TeamSection/TeamSection';
import TestimonialsSection from '../../components/TestimonialsSection/TestimonialsSection';

const Home = () => {
  return (
    <div className="home-page">
      <HeroCarousel />
      <ProductsSection />
      <AboutSection />
      <FeaturesSection />
      <BannerSection />
      <ServicesSection />
      <GallerySection />
      <TeamSection />
      <TestimonialsSection />
    </div>
  );
};

export default Home;
