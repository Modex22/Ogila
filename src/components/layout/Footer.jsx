import React from "react";
import { useEffect, useRef } from "react";
import Icon from "../common/Icon.jsx";
import Newsletter from "./Newsletter.jsx";
import AppLink from "../common/AppLink.jsx";
import { brand, supportLinks } from "../../data/brand.js";
export default function Footer() {
  const root = useRef();
  useEffect(() => {
    const sync = () =>
      root.current
        ?.querySelectorAll(".footer-columns>details")
        .forEach((d) => (d.open = innerWidth >= 750));
    sync();
    addEventListener("resize", sync);
    return () => removeEventListener("resize", sync);
  }, []);
  return (
    <footer ref={root} data-section="footer">
      <div className="footer-columns">
        {[
          ["HELP DESK", "Contact us", "Delivery & shipping"],
          [
            "CULTURE & STORES",
            "About us",
          ],
          [
            "CONNECT",
            "Instagram",
          ],
        ].map((col) => (
          <details key={col[0]} open>
            <summary>
              {col[0]}
              <Icon name="plus" size={18} className="footer-expand" />
              <Icon name="minus" size={18} className="footer-collapse" />
            </summary>
            {col.slice(1).map((t) => {
              if (t === "About us") return <AppLink key={t} to="/pages/about">ABOUT US <Icon name="arrow-right" size={12} /></AppLink>;
              const supportLink = supportLinks.find(
                (link) => link.label.toLowerCase() === t.toLowerCase(),
              );
              if (supportLink)
                return (
                  <AppLink key={t} to={supportLink.path}>
                    {t.toUpperCase()} <Icon name="arrow-right" size={12} />
                  </AppLink>
                );
              return (
                <a
                  key={t}
                  href={brand.instagram.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.toUpperCase()} <Icon name="external" size={12} />
                </a>
              );
            })}
          </details>
        ))}
        <div>
          <h2>SUBSCRIBE</h2>
          <Newsletter />
        </div>
      </div>
      <div className="footer-bottom">
        <div>
          <div className="payments" role="group" aria-label="Paystack payment methods">
            <span>VISA</span>
            <span aria-label="Mastercard" role="img">
              <Icon name="mastercard" size={24} />
            </span>
            <span>Verve</span>
            <span>
              <Icon name="bank" size={22} /> Bank Transfer
            </span>
            <span>
              <Icon name="phone" size={20} /> USSD
            </span>
            <span>Paystack</span>
          </div>
          <p>
            OGILA COMMUNITY © 2026 OGILA · TERMS & CONDITIONS ·
            PRIVACY POLICY
          </p>
        </div>
        <em>
          OGILA is a community shaped by creativity, individuality and connection.
          We celebrate the people who bring their own stories and perspectives
          to what they wear. Together, we make space for self-expression,
          shared inspiration and a sense of belonging.
        </em>
      </div>
    </footer>
  );
}
