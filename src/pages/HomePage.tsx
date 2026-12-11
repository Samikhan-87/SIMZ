import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { FeaturedProductsSection } from '../components/home/FeaturedProductsSection';
// import { LivingModel3DSection } from '../components/home/LivingModel3DSection';
import { EditorialGallerySection } from '../components/home/EditorialGallerySection';
import { CollectionIntroSection } from '../components/home/CollectionIntroSection';
import { TextileStorytellingSection } from '../components/home/TextileStorytellingSection';
import { CampaignInterludeSection } from '../components/home/CampaignInterludeSection';
import { BrandStorySection } from '../components/home/BrandStorySection';
import { ClientReviewsSection } from '../components/home/ClientReviewsSection';
import { TrustAndCareSection } from '../components/home/TrustAndCareSection';

export const HomePage: React.FC = () => {
  return (
    <main>
      <HeroSection />
      <FeaturedProductsSection />
      {/* <LivingModel3DSection /> */}
      <EditorialGallerySection />
      <CollectionIntroSection />
      <TextileStorytellingSection />
      <CampaignInterludeSection />
      <BrandStorySection />
      <ClientReviewsSection />
      <TrustAndCareSection />
    </main>
  );
};
