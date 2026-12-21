import React from "react";
import SupportLayout from "../components/layout/SupportLayout.jsx";
import AppLink from "../components/common/AppLink.jsx";
import Icon from "../components/common/Icon.jsx";
import { brand } from "../data/brand.js";

const questions = [
  {
    title: "Can you deliver to my location?",
    answer:
      "Send your city and country with your enquiry so OGILA can confirm delivery availability for your destination.",
  },
  {
    title: "How much will delivery cost?",
    answer:
      "Ask OGILA for the delivery cost for your destination before paying for your order.",
  },
  {
    title: "When will my order arrive?",
    answer:
      "Confirm the dispatch date and estimated delivery window for your chosen item when arranging your order.",
  },
  {
    title: "I need an update on an existing order.",
    answer:
      "Contact OGILA with your order reference, if available, and the name used for the order. Ask for the latest dispatch or delivery update.",
  },
  {
    title: "Can I buy through a stockist?",
    answer:
      "OGILA lists @gatherhouseafrica and @16by16 as stockists. Contact your chosen stockist to check product availability and its own collection or delivery arrangements.",
  },
];

export default function ShippingPage() {
  return (
    <SupportLayout
      title="Delivery & shipping"
      path="/pages/shipping"
      intro="From choosing your bag to getting it to you. Confirm delivery details with OGILA when arranging your order."
    >
      <section className="support-delivery-note">
        <p className="support-eyebrow">BEFORE YOU ORDER</p>
        <h2>Start with a message.</h2>
        <p>
          OGILA takes order enquiries by Instagram DM. Include the item you want
          and your delivery city, then confirm availability, the delivery charge
          and expected timing before payment.
        </p>
        <a
          className="support-button"
          href={brand.instagram.url}
          target="_blank"
          rel="noreferrer"
        >
          ASK ABOUT DELIVERY <Icon name="external" size={16} />
        </a>
      </section>
      <section className="support-faq" aria-label="Delivery enquiries">
        {questions.map((question, index) => (
          <details key={question.title} open={index === 0}>
            <summary>
              {question.title}
              <Icon name="plus" size={18} className="support-expand" />
              <Icon name="minus" size={18} className="support-collapse" />
            </summary>
            <p>{question.answer}</p>
          </details>
        ))}
      </section>
      <section className="support-packaging" aria-labelledby="packaging-title">
        <p className="support-eyebrow">CONSIDERED PACKAGING</p>
        <h2 id="packaging-title">Wrapped with a second life in mind.</h2>
        <p>
          OGILA parcels are carefully packed using recycled newspaper. It is
          lightweight, protective and gives existing paper another useful life
          before it is recycled again. Choosing newspaper over extra plastic
          helps reduce waste and supports a more circular way of getting your
          order to you.
        </p>
        <div className="support-packaging-grid">
          {[
            "ogila.house_1752168467_3673777831732703144_74089605528.jpg",
            "ogila.house_1752168467_3673777831732714697_74089605528.jpg",
            "ogila.house_1752168467_3673777831732786311_74089605528.jpg",
            "ogila.house_1752168467_3673777831732808237_74089605528.jpg",
          ].map((filename, index) => (
            <img
              key={filename}
              src={`/assets/packaging/${filename}`}
              alt={`OGILA order wrapped in recycled newspaper ${index + 1}`}
              loading="lazy"
            />
          ))}
        </div>
      </section>
      <div className="support-help">
        <h2>Still need a hand?</h2>
        <AppLink className="support-inline-link" to="/pages/contact">
          Contact OGILA <Icon name="arrow-right" size={16} />
        </AppLink>
      </div>
    </SupportLayout>
  );
}
