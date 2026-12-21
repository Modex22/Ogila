import React from "react";
import AppLink from "../common/AppLink.jsx";
import { sections } from "../../data/storefront.js";
import { collectionPath } from "../../utils/routes.js";
import { useStore } from "../../context/StoreContext.jsx";
export default function MegaMenu() {
  const { menu, setMenu } = useStore();
  return (
    <div className="mega" onMouseLeave={() => setMenu("")}>
      <div className="mega-links">
        {(menu === "CULTURE"
          ? [
              ["NEWS", ...sections[5].images.slice(0, 5).map((i) => i.alt)],
              ["INSIDE OGILA", "About the brand", "Stores", "Sustainability"],
            ]
          : [
              menu === "WOMENS"
                ? ["New Arrivals", "Best Sellers", "Shop All"]
                : ["New Arrivals", "Best Sellers", "Shop All", "Essentials"],
              menu === "WOMENS"
                ? ["Dresses", "Skirts", "Tops"]
                : [
                    "All Tops",
                    "Tees",
                    "Shirts",
                    "Long Sleeves",
                    "Jumpers & Hoodies",
                    "Jackets",
                  ],
              menu === "WOMENS"
                ? ["Pants", "Shorts", "Sets", "Jumpsuits"]
                : ["All Bottoms", "Skirts", "Shorts", "Pants", "Jeans"],
              menu === "WOMENS" ? [] : ["Accessories", "Headwear", "Sale"],
            ]
        ).map((col, i) => (
          <div key={i}>
            {col.map((t) => (
              <AppLink
                key={t}
                to={
                  menu === "CULTURE"
                    ? "/blogs/behind-the-brand"
                    : collectionPath(menu.toLowerCase(), t)
                }
              >
                {t}
              </AppLink>
            ))}
          </div>
        ))}
      </div>
      <img
        src={sections[menu === "MENS" ? 3 : 1].images[0].src}
        alt="Latest collection"
      />
    </div>
  );
}
