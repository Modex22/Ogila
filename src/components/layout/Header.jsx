import React from "react";
import AppLink from "../common/AppLink.jsx";
import Icon from "../common/Icon.jsx";
import MegaMenu from "./MegaMenu.jsx";
import { logos } from "../../data/storefront.js";
import { useScrolled } from "../../hooks/useScrolled.js";
import { useStore } from "../../context/StoreContext.jsx";
export default function Header() {
  const { home, menu, setMenu, panel, setPanel, region, bag } = useStore();
  const scrolled = useScrolled();
  return (
    <header
      className={`${home && !scrolled && !menu ? "transparent" : ""}`}
      data-section="header"
      onMouseLeave={() => setMenu("")}
    >
      <div className="announcement">FREE SHIPPING ON ORDERS OVER ₦135,000</div>
      <div className="nav">
        <div className="desktop-nav">
          {["BAGS", "WOMENS", "MENS", "CULTURE"].map((n) => (
            <button
              key={n}
              className={n === "CULTURE" ? "ogila-news" : undefined}
              onMouseEnter={() => setMenu(n)}
              onFocus={() => setMenu(n)}
              onClick={() => setMenu(n)}
              aria-expanded={menu === n}
            >
              {n === "CULTURE" ? "OGILA NEWS" : n}
            </button>
          ))}
        </div>
        <div className="mobile-nav">
          <button aria-label="Open menu" onClick={() => setPanel("menu")}>
            <Icon name="menu" />
          </button>
          <button aria-label="Search" onClick={() => setPanel("search")}>
            <Icon name="search" />
          </button>
        </div>
        <AppLink to="/" className="logo">
          <img src={logos[0]} alt="OGILA HOUSE" />
        </AppLink>
        <div className="actions">
          <button className="region" onClick={() => setPanel("region")}>
            {region.split(" · ")[1]}<Icon name="chevron-down" size={12} />
          </button>
          <button
            className="desktop-search"
            aria-label="Search"
            onClick={() => setPanel("search")}
          >
            <Icon name="search" />
          </button>
          <button aria-label="Shopping bag" onClick={() => setPanel("bag")}>
            <Icon name="bag" />
            <span>{bag.reduce((n, x) => n + x.qty, 0) || ""}</span>
          </button>
        </div>
      </div>
      {menu && <MegaMenu />}
    </header>
  );
}
