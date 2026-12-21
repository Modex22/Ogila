import React, { useEffect } from "react";
import AppLink from "../components/common/AppLink.jsx";
import { newsArticles } from "../data/news.js";
import { useStore } from "../context/StoreContext.jsx";

export default function CulturePage() {
  const { url } = useStore();
  const slug = url.split("/").filter(Boolean).pop();
  const article = newsArticles.find((item) => item.slug === slug);

  useEffect(() => {
    const previous = document.title;
    document.title = article ? `OGILA News | ${article.heading}` : "OGILA News";
    return () => { document.title = previous; };
  }, [article]);

  if (!article) {
    return (
      <main className="culture-page news-index">
        <p className="support-eyebrow">OGILA NEWS</p>
        <h1>THE OGILA STORIES.</h1>
        <div className="news-track">
          {newsArticles.map((item) => (
            <AppLink key={item.slug} className="news-article" to={`/news/${item.slug}`}>
              <img src={item.thumbnail} alt={item.heading} />
              <h2>{item.heading}</h2>
              <span>READ STORY</span>
            </AppLink>
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="culture-page outreach-page">
      <AppLink to="/blogs/behind-the-brand" className="gallery-back">‹ Back to OGILA News</AppLink>
      <p className="support-eyebrow">{article.eyebrow}</p>
      <h1>{article.title}</h1>
      <div className="outreach-layout">
        <div className="outreach-images">
          {article.images.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`OGILA community outreach ${index + 1}`}
              loading={index === 0 ? "eager" : "lazy"}
            />
          ))}
        </div>
        <article className="outreach-copy">
          <p className="support-eyebrow">OGILA COMMUNITY</p>
          <h2>{article.heading}</h2>
          {article.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </article>
      </div>
    </main>
  );
}
