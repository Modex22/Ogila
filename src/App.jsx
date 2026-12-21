import React from "react";
import { useStore } from "./context/StoreContext.jsx";
import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import StorePanels from "./components/panels/StorePanels.jsx";
import HomePage from "./pages/HomePage.jsx";
import CollectionPage from "./pages/CollectionPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import CulturePage from "./pages/CulturePage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import ShippingPage from "./pages/ShippingPage.jsx";
import GalleryPage from "./pages/GalleryPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
export default function App() {
  const { home, current, url } = useStore();
  return (
    <>
      <Header />
      {home ? (
        <HomePage />
      ) : url === "/pages/contact" || url === "/pages/contact/" ? (
        <ContactPage />
      ) : url === "/pages/shipping" || url === "/pages/shipping/" ? (
        <ShippingPage />
      ) : url.replace(/\/$/, "") === "/pages/about" ? (
        <AboutPage />
      ) : url.replace(/\/$/, "") === "/pages/community-gallery" ? (
        <GalleryPage />
      ) : url.startsWith("/news/") ||
        ["/pages/community-outreach", "/blogs/behind-the-brand", "/news"].includes(url.replace(/\/$/, "")) ? (
        <CulturePage />
      ) : current ? (
        <ProductPage key={current.id} p={current} />
      ) : url.startsWith("/collections") ? (
        <CollectionPage key={url} />
      ) : (
        <CulturePage />
      )}
      <Footer />
      <StorePanels />
    </>
  );
}
