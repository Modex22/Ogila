import React from "react";
import { sections } from "../../data/storefront.js";

export default function NewsSection() {
  return (
    <section className="news" data-section="news">
      <div className="marquee">{"OGILA NEWS .　".repeat(12)}</div>
      <div className="news-track">
        {sections[5].images.map((im, i) => (
          <a
            key={im.src}
            href={`https://afends.com${sections[5].links[i]?.href || "/blogs/behind-the-brand"}`}
            target="_blank"
            rel="noreferrer"
          >
            <img src={im.src} alt={im.alt} loading="lazy" />
          </a>
        ))}
      </div>
    </section>
  );
}
