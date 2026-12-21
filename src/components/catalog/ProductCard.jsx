import React from "react";
import AppLink from "../common/AppLink.jsx";
import Icon from "../common/Icon.jsx";
import { useStore } from "../../context/StoreContext.jsx";
export default function ProductCard({ p }) {
  const { setQuick, setSize, setNotice } = useStore();
  return (
    <article className="product-card">
      <AppLink to={p.href} className="product-image">
        <img src={p.images[0]} alt={p.name} loading="lazy" />
        {p.images[1] && (
          <img className="alternate" src={p.images[1]} alt="" loading="lazy" />
        )}
        {p.material && <span className="material">{p.material}</span>}
      </AppLink>
      <button
        className="quick"
        aria-label={`Quick add ${p.name}`}
        onClick={() => {
          setQuick(p);
          setSize(p.sizes?.[0] || "");
          setNotice("");
        }}
      >
        <Icon name="plus" />
      </button>
      <AppLink to={p.href}>
        <strong>{p.name.split(" - ")[0].toUpperCase()}</strong>
        <span>{p.name.split(" - ")[1]?.toUpperCase() || p.category}</span>
        <b>{p.price || "View product"}</b>
      </AppLink>
    </article>
  );
}
