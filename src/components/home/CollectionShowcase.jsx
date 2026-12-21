import React from "react";
import { useState, useRef } from "react";
import AppLink from "../common/AppLink.jsx";
import Icon from "../common/Icon.jsx";
import { products, sections } from "../../data/storefront.js";
import { bagCategories, bagProducts } from "../../data/bags.js";
import { womenCategories } from "../../data/womens.js";
import { menCategories } from "../../data/mens.js";
import { collectionPath } from "../../utils/routes.js";
import ProductCard from "../catalog/ProductCard.jsx";

export default function CollectionShowcase({ gender, index }) {
  const [tab, setTab] = useState("SHOP BY COLLECTION");
  const track = useRef();
  const categories = gender === "bags" ? bagCategories
    : gender === "womens" ? womenCategories : menCategories;
  const tabs = ["SHOP BY COLLECTION", ...categories];
  const matches = (p) =>
    tab === "SHOP BY COLLECTION" || p.category === tab;
  const list = products.filter((p) => p.gender === gender && matches(p));
  const title = gender === "bags" ? "ALL BAGS"
    : gender === "womens" ? "ALL WOMENS CLOTHING" : "ALL MEN'S CLOTHING";
  const image = gender === "bags" ? bagProducts[0].images[0] : sections[index].images[0].src;
  return (
    <section className="merch" data-section={gender}>
      <AppLink
        className="collection-banner"
        to={collectionPath(gender, "Shop All")}
      >
        <img src={image} alt={`${gender} collection`} />
        <div>
          <h2>{title}</h2>
          <b>SHOP NOW <Icon name="play" size={10} /></b>
        </div>
      </AppLink>
      <div className="merch-content">
        <h2 className="mobile-title">
          {gender === "bags" ? <AppLink to={collectionPath(gender, "Shop All")}>{title}</AppLink> : title}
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
          onChange={(e) => {
            setTab(e.target.value);
            track.current?.scrollTo({ left: 0 });
          }}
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
