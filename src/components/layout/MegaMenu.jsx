import React from "react";
import AppLink from "../common/AppLink.jsx";
import { sections } from "../../data/storefront.js";
import { bagProducts } from "../../data/bags.js";
import { collectionPath } from "../../utils/routes.js";
import { useStore } from "../../context/StoreContext.jsx";
export default function MegaMenu() {
  const { menu, setMenu } = useStore();
  return (
    <div className="mega" onMouseLeave={() => setMenu("")}>
      <div className="mega-links">
        {menu === "CULTURE" && <div><AppLink to="/pages/community-gallery" className="ogila-news">OGILA GALLERY</AppLink></div>}
        {(menu === "CULTURE"
          ? [
              ["OGILA NEWS", "Community Outreach"],
              ["About us"],
            ]
          : menu === "BAGS"
          ? [
              ["Shop All"],
              ["Hobo Bags", "Tote Bags", "Pouches"],
            ]
          : [
              menu === "WOMENS"
                ? ["New Arrivals", "Best Sellers", "Shop All"]
                : ["New Arrivals", "Best Sellers", "Shop All", "Essentials"],
              menu === "WOMENS"
                ? ["Dresses", "Skirts", "Tops"]
                : [
                    "Shirts",
                    "Tees",
                    "Hoodies",
                    "Tanks",
                  ],
              menu === "WOMENS"
                ? ["Pants", "Shorts", "Sets", "Jumpsuits"]
                : ["Shorts"],
            ]
        ).map((col, i) => (
          <div key={i}>
            {col.map((t) => (
              <AppLink
                key={t}
                to={
                  t === "About us" ? "/pages/about" : t === "Community Outreach"
                    ? "/news/community-outreach"
                    : menu === "CULTURE"
                    ? "/pages/community-outreach"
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
        src={menu === "BAGS" ? bagProducts[0].images[0] : sections[menu === "MENS" ? 3 : 1].images[0].src}
        alt="Latest collection"
      />
    </div>
  );
}
