import React from "react";
import { sections } from "../data/storefront.js";
import Icon from "../components/common/Icon.jsx";
export default function CulturePage() {
  return (
    <main className="culture-page">
      <h1>OGILA NEWS</h1>
      <div className="news-track">
        {sections[5].images.map((im, i) => (
          <a
            key={im.src}
            href={`https://afends.com${sections[5].links[i]?.href}`}
            target="_blank"
            rel="noreferrer"
          >
            <img src={im.src} alt={im.alt} />
            <h2>{im.alt} <Icon name="external" size={14} /></h2>
          </a>
        ))}
      </div>
    </main>
  );
}
