import React from "react";
import { useState } from "react";
import AppLink from "../components/common/AppLink.jsx";
import { useStore } from "../context/StoreContext.jsx";
import { collectionPath } from "../utils/routes.js";
export default function ProductPage({ p }) {
  const { add, notice } = useStore();
  const [selected, setSelected] = useState(p.sizes?.[0] || "");
  const color = p.color || (p.name.split(" - ").length > 2 ? p.name.split(" - ").at(-1) : null);
  return (
    <main className="product-page">
      <div className="product-photos">
        {p.images.map((im, i) => (
          <img key={im} src={im} alt={`${p.name} view ${i + 1}`} />
        ))}
      </div>
      <div className="product-info">
        <p>
          <AppLink to={p.gender === "bags" ? collectionPath("bags", "Shop All") : `/collections/${p.gender}-new-arrivals`}>
            {p.gender.toUpperCase()}
          </AppLink>{" "}
          / {p.name.split(" - ")[0].toUpperCase()}
        </p>
        <h1>{p.name.split(" - ")[0].toUpperCase()}</h1>
        <h2>{p.name.split(" - ").slice(1).join(" - ") || p.category}</h2>
        <p>{p.price}</p>
        <hr />
        {color && <p>Colour: {color}</p>}
        {p.sizes ? <p>Size: {p.sizes[0]}</p> : (
          <>
            <label>SELECT SIZE</label>
            <div className="sizes">
              {["XS", "S", "M", "L", "XL"].map((z) => (
                <button
                  key={z}
                  aria-pressed={selected === z}
                  className={selected === z ? "selected" : ""}
                  onClick={() => setSelected(z)}
                >
                  {z}
                </button>
              ))}
            </div>
          </>
        )}
        <button className="black" onClick={() => add(p, selected)}>
          ADD TO BAG
        </button>
        <p role="status">{notice}</p>
        <details open>
          <summary>DETAILS</summary>
          <p>{p.name}. Explore the latest OGILA collection.</p>
        </details>
        <details>
          <summary>SIZE & FIT</summary>
          <p>{p.sizes ? "This bag comes in one size." : "Choose your usual size. Refer to the original product listing for full garment measurements."}</p>
        </details>
        <details>
          <summary>DELIVERY & RETURNS</summary>
          <p>
            This is a local storefront preview. Orders and payments are not
            processed.
          </p>
        </details>
      </div>
    </main>
  );
}
