import React from "react";
import ValueIcon from "./ValueIcon.jsx";

const values = [
  { icon: "community", label: "COMMUNITY" },
  { icon: "recycling", label: "RECYCLING" },
  { icon: "resourcefulness", label: "RESOURCEFULNESS" },
  { icon: "reuse", label: "REUSABLE DESIGN" },
  { icon: "creativity", label: "CREATIVITY" },
];

export default function BrandValues() {
  return (
    <section className="values" data-section="values" aria-label="OGILA values">
      {values.map(({ icon, label }) => (
        <div key={icon}>
          <ValueIcon name={icon} />
          <b>{label}</b>
        </div>
      ))}
    </section>
  );
}
