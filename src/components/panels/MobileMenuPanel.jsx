import React from "react";
import AppLink from "../common/AppLink.jsx";
import { collectionPath } from "../../utils/routes.js";
export default function MobileMenuPanel() {
  return (
    <>
      <h2>EXPLORE</h2>
      {["womens", "mens"].map((g) => (
        <details open key={g}>
          <summary>{g.toUpperCase()}</summary>
          {(g === "womens" ? [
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
      <AppLink to="/blogs/behind-the-brand">CULTURE</AppLink>
    </>
  );
}
