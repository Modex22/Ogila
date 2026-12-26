import React from "react";
import AppLink from "../common/AppLink.jsx";
import { collectionPath } from "../../utils/routes.js";
export default function MobileMenuPanel() {
  return (
    <>
      <h2 className="mobile-menu-title">EXPLORE</h2>
      {["bags", "womens", "mens"].map((g) => (
        <details key={g}>
          <summary>{g.toUpperCase()}</summary>
          {(g === "bags" ? ["Shop All", "Hobo Bags", "Tote Bags", "Pouches"] : g === "womens" ? [
            "New Arrivals", "Best Sellers", "Shop All", "Dresses", "Skirts",
            "Tops", "Pants", "Shorts", "Sets", "Jumpsuits",
          ] : [
            "New Arrivals", "Best Sellers", "Shop All", "Tees", "Shirts",
            "Pants", "Accessories", "Sale",
          ]).map((t) => (
            <AppLink key={t} to={collectionPath(g, t)}>
              {t}
            </AppLink>
          ))}
        </details>
      ))}
      <AppLink to="/blogs/behind-the-brand" className="ogila-news">OGILA NEWS</AppLink>
      <AppLink to="/pages/community-gallery" className="ogila-news ogila-gallery-link">OGILA GALLERY</AppLink>
    </>
  );
}
