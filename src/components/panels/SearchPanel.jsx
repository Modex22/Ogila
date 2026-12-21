import React from "react";
import AppLink from "../common/AppLink.jsx";
import { products } from "../../data/storefront.js";

import { useStore } from "../../context/StoreContext.jsx";
export default function SearchPanel() {
  const { query, setQuery } = useStore();
  return (
    <>
      <h2>SEARCH</h2>
      <input
        className="search-input"
        aria-label="Search products"
        placeholder="Search products…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoFocus
      />
      <div className="search-results">
        {products
          .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
          .map((p) => (
            <AppLink key={p.id} to={p.href}>
              <img src={p.images[0]} alt="" />
              <span>
                {p.name}
                <br />
                <b>{p.price}</b>
              </span>
            </AppLink>
          ))}
      </div>
      {!products.some((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()),
      ) && <p>No matching products found.</p>}
    </>
  );
}
