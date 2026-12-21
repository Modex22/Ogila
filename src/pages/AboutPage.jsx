import React, { useEffect } from "react";
import AppLink from "../components/common/AppLink.jsx";
import Icon from "../components/common/Icon.jsx";
import { communityPhotos } from "../data/community.js";

export default function AboutPage() {
  useEffect(() => {
    const previous = document.title;
    document.title = "About us | OGILA";
    return () => { document.title = previous; };
  }, []);
  return (
    <main className="about-page">
      <nav className="support-breadcrumb" aria-label="Breadcrumb">
        <AppLink to="/">HOME</AppLink><span aria-hidden="true">/</span><span>ABOUT US</span>
      </nav>
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-intro">
          <p className="support-eyebrow">OGILA COMMUNITY</p>
          <h1 id="about-title">ABOUT US</h1>
          <p className="about-lead">A space for individuality.<br />A community to belong to.</p>
          <p>OGILA is shaped by creativity, individuality and connection. We celebrate the people who bring their own stories and perspectives to what they wear, what they carry and how they move through the world.</p>
          <p>Our community is an invitation to show up as yourself, share what inspires you and make room for others to do the same.</p>
          <AppLink to="/pages/community-gallery" className="support-button">MEET THE COMMUNITY <Icon name="arrow-right" size={18} /></AppLink>
        </div>
        <figure className="about-photo">
          <img src={communityPhotos[4].src} alt="People gathered together at an OGILA community event" />
          <figcaption>OUR PEOPLE. OUR STORIES.</figcaption>
        </figure>
      </section>
      <section className="about-values" aria-label="What brings us together">
        <div><span>01</span><h2>COME AS YOU ARE</h2><p>Personal style starts with you. We make space for different perspectives and the freedom to express your own.</p></div>
        <div><span>02</span><h2>SHARE THE INSPIRATION</h2><p>A conversation, a photograph, an everyday moment. The things we share help us see something new in one another.</p></div>
        <div><span>03</span><h2>MAKE CONNECTIONS</h2><p>Community grows through the people in it. OGILA brings those stories together and gives them a place to be seen.</p></div>
      </section>
      <section className="about-connect">
        <h2>YOU'RE PART OF THE STORY.</h2>
        <AppLink to="/pages/contact" className="support-inline-link">Get in touch <Icon name="arrow-right" size={18} /></AppLink>
      </section>
    </main>
  );
}
