import React from "react";
import { useState, useRef } from "react";
import AppLink from "../common/AppLink.jsx";
import Icon from "../common/Icon.jsx";
import { products, sections } from "../../data/storefront.js";
import { womenCategories } from "../../data/womens.js";
import ProductCard from "../catalog/ProductCard.jsx";

const mensPatterns = {
  TEES: "tee",
  BOARDSHORTS: "boardshort",
  SHIRTS: "shirt",
  SHORTS: "short",
};

export default function CollectionShowcase({ gender, index }) {
  const [tab, setTab] = useState("SHOP BY COLLECTION");
  const track = useRef();
  const tabs =
    gender === "womens"
      ? ["SHOP BY COLLECTION", ...womenCategories]
      : ["SHOP BY COLLECTION", "TEES", "BOARDSHORTS", "SHIRTS", "SHORTS"];
  const matches = (p) =>
    tab === "SHOP BY COLLECTION" ||
    (gender === "womens"
      ? p.category === tab
      : new RegExp(mensPatterns[tab], "i").test(p.name));
  const list = products.filter((p) => p.gender === gender && matches(p));
  return (
    <section className="merch" data-section={gender}>
      <AppLink
        className="collection-banner"
        to={`/collections/all-${gender}-clothing`}
      >
        <img src={sections[index].images[0].src} alt={`${gender} collection`} />
        <div>
          <h2>ALL {gender === "womens" ? "WOMENS" : "MEN'S"} CLOTHING</h2>
          <b>SHOP NOW <Icon name="play" size={10} /></b>
        </div>
      </AppLink>
      <div className="merch-content">
        <h2 className="mobile-title">
          ALL {gender === "womens" ? "WOMENS" : "MEN'S"} CLOTHING
        </h2>
        <div className="tabs">
          {tabs.map((t) => (
            <button
              key={t}
              className={t === tab ? "active" : ""}
              onClick={() => {
                setTab(t);
                track.current?.scrollTo({ left: 0 });
              }}
            >
              {t}
            </button>
          ))}
        </div>
        <select
          className="mobile-tabs"
          value={tab}
          onChange={(e) => setTab(e.target.value)}
          aria-label={`${gender} collection`}
        >
          {tabs.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <div className="product-track" ref={track}>
          {list.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
        {list.length > 3 && (
          <button
            className="next"
            aria-label={`Next ${gender} products`}
            onClick={() =>
              track.current.scrollBy({
                left: track.current.clientWidth * 0.8,
                behavior: "smooth",
              })
            }
          >
            <Icon name="arrow-right" />
          </button>
        )}
      </div>
    </section>
  );
}
