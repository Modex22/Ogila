import React from "react";
import { useStore } from "./context/StoreContext.jsx";
import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import StorePanels from "./components/panels/StorePanels.jsx";
import HomePage from "./pages/HomePage.jsx";
import CollectionPage from "./pages/CollectionPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import CulturePage from "./pages/CulturePage.jsx";
export default function App() {
  const { home, current, url } = useStore();
  return (
    <>
      <Header />
      {home ? (
        <HomePage />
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
