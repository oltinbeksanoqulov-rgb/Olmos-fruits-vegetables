import React from 'react';
import HeroBanner from '../components/home/HeroBanner';
import CategoryPills from '../components/home/CategoryPills';
import PopularProducts from '../components/home/PopularProducts';
import WhyChooseUs from '../components/home/WhyChooseUs';
import SpecialOffers from '../components/home/SpecialOffers';

export default function HomePage() {
  return (
    <div className="space-y-4">
      {/* 1. Hero Showcase Banner */}
      <HeroBanner />

      {/* 2. Top Category Pills */}
      <CategoryPills />

      {/* 3. Eng Mashhur Mahsulotlar (Popular) */}
      <PopularProducts />

      {/* 4. Nega aynan biz? (Why Choose Us) */}
      <WhyChooseUs />

      {/* 5. Special Offers & Sale Banner */}
      <SpecialOffers />
    </div>
  );
}
