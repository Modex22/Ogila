import React from "react";
import Hero from "../components/home/Hero.jsx";
import BestSellers from "../components/home/BestSellers.jsx";
import BrandValues from "../components/home/BrandValues.jsx";
import NewsSection from "../components/home/NewsSection.jsx";
import CollectionShowcase from "../components/home/CollectionShowcase.jsx";
export default function HomePage() {
  return (
    <main>
      <Hero />
      <CollectionShowcase gender="bags" />
      <CollectionShowcase gender="womens" index={1} />
      <BestSellers />
      <CollectionShowcase gender="mens" index={3} />
      <NewsSection />
      <BrandValues />
    </main>
  );
}
