import React from "react";
import { useState } from "react";
import AppLink from "../components/common/AppLink.jsx";
import Icon from "../components/common/Icon.jsx";
import ProductCard from "../components/catalog/ProductCard.jsx";
import { products } from "../data/storefront.js";
import { bagCategories } from "../data/bags.js";
import { getWomenCategory, womenCategories } from "../data/womens.js";
import { menCategories } from "../data/mens.js";
import { formatCollectionTitle } from "../utils/routes.js";
import { useStore } from "../context/StoreContext.jsx";
export default function CollectionPage() {
  const { url } = useStore();
  const [sort, setSort] = useState("Featured"),
    [filter, setFilter] = useState("All"),
    [show, setShow] = useState(false);
  const gender = url.split("/")[2]?.split("-").includes("bags") ? "bags"
    : url.includes("womens") ? "womens" : "mens";
  const slug = url.split("/").pop();
  let list = products.filter((p) => p.gender === gender);
  const categories = gender === "bags" ? bagCategories
    : gender === "womens" ? womenCategories : menCategories;
  const types = ["All", ...categories];
  const inferred = gender === "womens"
    ? slug.split("-").map(getWomenCategory).find(Boolean)
    : categories.find((category) =>
        slug.includes(category.toLowerCase().replaceAll(" ", "-")),
      );
  if (filter !== "All" || inferred)
    list = list.filter((p) => p.category === (filter !== "All" ? filter : inferred));
  if (sort === "A–Z")
    list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  if (sort.includes("Price"))
    list = [...list].sort(
      (a, b) => a.priceAmount - b.priceAmount,
    );
  if (sort === "Price: high to low") list.reverse();
  const groups = filter === "All" && !inferred && sort === "Featured"
    ? categories.map((category) => ({
        category,
        products: list.filter((p) => p.category === category),
      })).filter((group) => group.products.length)
    : [];
  return (
    <main className="collection-page">
      <div className="breadcrumbs">
        <AppLink to="/">HOME</AppLink> / {formatCollectionTitle(slug)}
      </div>
      <h1>{formatCollectionTitle(slug)}</h1>
      <div className="collection-toolbar">
        <button onClick={() => setShow(!show)} aria-expanded={show}>
          FILTER <Icon name={show ? "minus" : "plus"} size={16} />
        </button>
        <span>{list.length} products</span>
        <label>
          SORT BY{" "}
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            {[
              "Featured",
              "A–Z",
              "Price: low to high",
              "Price: high to low",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      </div>
      {show && (
        <div className="filter-options">
          {types.map((t) => (
            <button
              key={t}
              className={filter === t ? "selected" : ""}
              onClick={() => setFilter(t)}
            >
              {t}
            </button>
          ))}
        </div>
      )}
      <div className={`catalog${groups.length ? " grouped-catalog" : ""}`}>
        {groups.length ? groups.map((group) => (
          <section className="catalog-group" key={group.category} aria-label={group.category}>
            <h2>{group.category}</h2>
            <div className="catalog-group-products">
              {group.products.map((p) => <ProductCard p={p} key={p.id} />)}
            </div>
          </section>
        )) : list.map((p) => <ProductCard p={p} key={p.id} />)}
      </div>
      {!list.length && (
        <p className="empty">
          No products in this preview match the selected category.{" "}
          <button onClick={() => setFilter("All")}>Clear filter</button>
        </p>
      )}
    </main>
  );
}
