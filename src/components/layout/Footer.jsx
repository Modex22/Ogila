import React from "react";
import { useEffect, useRef } from "react";
import { footerLinks } from "../../data/storefront.js";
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
            "Concept stores",
            "Sustainability",
            "Blogs",
            "Careers",
          ],
          [
            "CONNECT",
            "Instagram",
            "Facebook",
            "YouTube",
            "Pinterest",
            "TikTok",
          ],
        ].map((col) => (
          <details key={col[0]} open>
            <summary>
              {col[0]}
              <Icon name="plus" size={18} className="footer-expand" />
              <Icon name="minus" size={18} className="footer-collapse" />
            </summary>
            {col.slice(1).map((t) => {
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
                  href={
                    t === "Instagram"
                      ? brand.instagram.url
                      : new URL(
                          footerLinks.find(
                            (x) => x.text.toLowerCase() === t.toLowerCase(),
                          )?.href || "/",
                          "https://afends.com",
                        ).href
                  }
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
          <div className="payments">
            <span>VISA</span>
            <span aria-label="Mastercard" role="img">
              <Icon name="mastercard" size={24} />
            </span>
            <span aria-label="Credit or debit card" role="img">
              <Icon name="card" size={22} />
            </span>
            <span>PayPal</span>
            <span>zip</span>
            <span aria-label="Apple Pay" role="img">
              <Icon name="apple" size={22} /> Pay
            </span>
            <span>G Pay</span>
            <span>shop Pay</span>
          </div>
          <p>
            QUESTION EVERYTHING © 2026 OGILA PTY LTD · TERMS & CONDITIONS ·
            PRIVACY POLICY
          </p>
        </div>
        <em>
          OGILA acknowledges the Bundjalung people as the traditional custodians
          of country that we live and work on today. We pay our respects to
          elders past and present and extend that respect to all aboriginal and
          Torres Strait Islander people today.
        </em>
      </div>
    </footer>
  );
}
