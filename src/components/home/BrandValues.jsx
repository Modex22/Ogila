import React from "react";
import { sections } from "../../data/storefront.js";

export default function BrandValues() {
  return (
    <section className="values" data-section="values">
      {sections[6].images.map((im, i) => (
        <div key={im.src}>
          <img src={im.src} alt="" />
          <b>
            {
              [
                "QUESTION EVERYTHING",
                "HEMP REVOLUTION",
                "",
                "CULTIVATING CHANGE",
                "KEEP IT KETTLE-ISH",
              ][i]
            }
          </b>
        </div>
      ))}
    </section>
  );
}
