import React from "react";
import { useEffect, useRef } from "react";
import { footerLinks } from "../../data/storefront.js";
import Newsletter from "./Newsletter.jsx";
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
          [
            "HELP DESK",
            "Contact us",
            "Delivery & shipping",
            "Returns",
            "Start a return",
            "Size guide",
            "Care guide",
            "Our fibres",
            "FAQ",
            "Gift cards",
          ],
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
            <summary>{col[0]}</summary>
            {col.slice(1).map((t) => (
              <a
                key={t}
                href={
                  new URL(
                    footerLinks.find(
                      (x) => x.text.toLowerCase() === t.toLowerCase(),
                    )?.href || "/",
                    "https://afends.com",
                  ).href
                }
                target="_blank"
                rel="noreferrer"
              >
                {t.toUpperCase()} ↗
              </a>
            ))}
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
            VISA　●●　▣　PayPal　zip　Pay　G Pay　shop Pay
          </div>
          <p>
            QUESTION EVERYTHING © 2026 OGILA PTY LTD · TERMS & CONDITIONS ·
            PRIVACY POLICY
          </p>
        </div>
        <em>
          OGILA acknowledges the Bundjalung people as the traditional
          custodians of country that we live and work on today. We pay our
          respects to elders past and present and extend that respect to all
          aboriginal and Torres Strait Islander people today.
        </em>
      </div>
    </footer>
  );
}
