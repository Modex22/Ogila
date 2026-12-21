import React from "react";

import { useStore } from "../../context/StoreContext.jsx";
export default function RegionPanel() {
  const { region, setRegion, close } = useStore();
  return (
    <>
      <h2>REGION & CURRENCY</h2>
      <p>All prices are shown in Nigerian naira (₦).</p>
      {[
        "Nigeria · NGN",
      ].map((r) => (
        <button
          className="region-option"
          key={r}
          onClick={() => {
            setRegion(r);
            close();
          }}
        >
          {r} {r === region ? "✓" : ""}
        </button>
      ))}
    </>
  );
}
