import React from "react";
import SupportLayout from "../components/layout/SupportLayout.jsx";
import AppLink from "../components/common/AppLink.jsx";
import Icon from "../components/common/Icon.jsx";
import { brand } from "../data/brand.js";

export default function ContactPage() {
  return (
    <SupportLayout
      title="Contact us"
      path="/pages/contact"
      intro="A question about a bag, an order, or something new? Get in touch with OGILA."
    >
      <section
        className="support-contact-card"
        aria-labelledby="contact-instagram"
      >
        <p className="support-eyebrow">ORDERS & ENQUIRIES</p>
        <h2 id="contact-instagram">Let's talk.</h2>
        <p>
          Order OGILA's reusable tote bags by sending a direct message on
          Instagram.
        </p>
        <a
          className="support-handle"
          href={brand.instagram.url}
          target="_blank"
          rel="noreferrer"
        >
          {brand.instagram.handle} <Icon name="external" size={20} />
        </a>
        <a
          className="support-button"
          href={brand.instagram.url}
          target="_blank"
          rel="noreferrer"
        >
          CONTACT ON INSTAGRAM <Icon name="external" size={16} />
        </a>
      </section>
      <section className="support-section" aria-labelledby="order-help">
        <h2 id="order-help">A little detail goes a long way.</h2>
        <p>
          For product enquiries, include the bag or design you're interested in.
          For an existing order, include your order reference, if you have one,
          and a brief description of what you need help with.
        </p>
        <AppLink className="support-inline-link" to="/pages/shipping">
          Questions about delivery? <Icon name="arrow-right" size={16} />
        </AppLink>
      </section>
      <section className="support-section" aria-labelledby="stockists">
        <p className="support-eyebrow">FIND OGILA</p>
        <h2 id="stockists">Our stockists.</h2>
        <p>
          OGILA's Instagram lists the stockists below. Contact them directly to
          check current availability and visiting details.
        </p>
        <div className="support-stockists">
          {brand.stockists.map((stockist) => (
            <a
              key={stockist.handle}
              href={stockist.url}
              target="_blank"
              rel="noreferrer"
            >
              {stockist.handle}
              <Icon name="external" size={18} />
            </a>
          ))}
        </div>
      </section>
    </SupportLayout>
  );
}
