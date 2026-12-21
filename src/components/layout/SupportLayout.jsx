import React, { useEffect } from "react";
import AppLink from "../common/AppLink.jsx";
import Icon from "../common/Icon.jsx";
import { supportLinks } from "../../data/brand.js";

export default function SupportLayout({ title, path, intro, children }) {
  useEffect(() => {
    const previous = document.title;
    document.title = `${title} | OGILA`;
    return () => {
      document.title = previous;
    };
  }, [title]);

  return (
    <main className="support-page">
      <nav className="support-breadcrumb" aria-label="Breadcrumb">
        <AppLink to="/">HOME</AppLink>
        <span aria-hidden="true">/</span>
        <span>{title.toUpperCase()}</span>
      </nav>
      <div className="support-layout">
        <aside className="support-sidebar">
          <p className="support-eyebrow">HERE TO HELP</p>
          <nav aria-label="Customer care">
            {supportLinks.map((link) => (
              <AppLink
                key={link.path}
                to={link.path}
                aria-current={path === link.path ? "page" : undefined}
              >
                {link.label}
                <Icon name="arrow-right" size={16} />
              </AppLink>
            ))}
          </nav>
          <AppLink
            to="/collections/womens-new-arrivals"
            className="support-back"
          >
            Explore the collection <Icon name="arrow-right" size={16} />
          </AppLink>
        </aside>
        <article className="support-content">
          <p className="support-eyebrow">OGILA COMMUNITY</p>
          <h1>{title.toUpperCase()}</h1>
          <p className="support-intro">{intro}</p>
          {children}
        </article>
      </div>
    </main>
  );
}
