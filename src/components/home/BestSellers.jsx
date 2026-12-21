import React from "react";
import { sections } from "../../data/storefront.js";
import AppLink from "../common/AppLink.jsx";
import Icon from "../common/Icon.jsx";
export default function BestSellers() {
  return (
    <section className="best" data-section="best">
      {sections[2].images.map((im, i) => (
        <AppLink
          key={im.src}
          to={`/collections/${i ? "mens" : "womens"}-best-sellers`}
        >
          <img src={im.src} alt={`${i ? "Mens" : "Womens"} best sellers`} />
          <div>
            <h2>BEST SELLERS</h2>
            <span>SHOP {i ? "MENS" : "WOMENS"} <Icon name="play" size={14} /></span>
          </div>
        </AppLink>
      ))}
    </section>
  );
}
