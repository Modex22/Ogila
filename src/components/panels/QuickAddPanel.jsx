import React from "react";

import { useStore } from "../../context/StoreContext.jsx";
export default function QuickAddPanel() {
  const { quick, size, setSize, add, notice } = useStore();
  return (
    <>
      <h2>QUICK ADD</h2>
      <img className="quick-preview" src={quick.images[0]} alt={quick.name} />
      <h3>{quick.name}</h3>
      <p>{quick.price}</p>
      {quick.sizes ? <p>Size: {quick.sizes[0]}</p> : (
        <div className="sizes">
          {["XS", "S", "M", "L", "XL"].map((z) => (
            <button
              key={z}
              className={z === size ? "selected" : ""}
              onClick={() => setSize(z)}
            >
              {z}
            </button>
          ))}
        </div>
      )}
      <button className="black" onClick={() => add(quick, size)}>
        ADD TO BAG
      </button>
      <p role="status">{notice}</p>
    </>
  );
}
