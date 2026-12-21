import React from "react";
import AppLink from "../common/AppLink.jsx";
import { newsArticles } from "../../data/news.js";

export default function NewsSection() {
  return (
    <section className="news" data-section="news">
      <div className="marquee">{"OGILA NEWS . Community Outreach . ".repeat(8)}</div>
      <div className="news-track">
        {newsArticles.map((article) => (
          <AppLink
            key={article.slug}
            className="news-article"
            to={`/news/${article.slug}`}
            aria-label={`Read ${article.heading}`}
          >
            <img src={article.thumbnail} alt={article.heading} loading="lazy" />
            <h2>{article.heading}</h2>
            <span>READ STORY</span>
          </AppLink>
        ))}
      </div>
    </section>
  );
}
