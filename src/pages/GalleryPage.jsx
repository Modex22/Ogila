import React, { useEffect, useRef, useState } from "react";
import { communityPhotos as photos } from "../data/community.js";
import AppLink from "../components/common/AppLink.jsx";

function Heart({ filled }) {
  return <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.7"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" /></svg>;
}

export default function GalleryPage() {
  const [favorites, setFavorites] = useState(() => {
    try { const saved = JSON.parse(localStorage.getItem("ogila-gallery-favorites")); return Array.isArray(saved) ? saved.filter(src => photos.some(p => p.src === src)) : []; } catch { return []; }
  });
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const touch = useRef(null);
  const visible = photos.filter(photo => filter === "all" || favorites.includes(photo.src));
  const index = photos.findIndex(photo => photo.src === selected);
  const photo = photos[index];
  const move = (direction) => setSelected(photos[(index + direction + photos.length) % photos.length].src);
  function toggle(src) { setFavorites(old => old.includes(src) ? old.filter(value => value !== src) : [...old, src]); }
  useEffect(() => { try { localStorage.setItem("ogila-gallery-favorites", JSON.stringify(favorites)); } catch {} }, [favorites]);
  useEffect(() => { const previous = document.title; document.title = "OGILA Gallery — Community"; return () => { document.title = previous; }; }, []);
  const open = selected !== null;
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    const element = dialog.current;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => { element.close(); document.body.style.overflow = overflow; if (previous?.isConnected) previous.focus(); };
  }, [open]);

  return (
    <main className="community-gallery">
      <div className="gallery-heading">
        <AppLink to="/" className="gallery-back">‹ Back to OGILA</AppLink>
        <p className="gallery-eyebrow">OUR PEOPLE. OUR STORIES.</p>
        <h1>OGILA GALLERY</h1>
        <div className="gallery-toolbar">
          <p aria-live="polite">{visible.length} {visible.length === 1 ? "photo" : "photos"} · Community</p>
          <div className="gallery-filters" role="group" aria-label="Filter photos">
            <button onClick={() => setFilter("all")} aria-pressed={filter === "all"}>All Photos</button>
            <button onClick={() => setFilter("favorites")} aria-pressed={filter === "favorites"}>Favorites</button>
          </div>
        </div>
      </div>
      <div className="community-grid">
        {visible.map((item, i) => <div className="community-photo" key={item.src}>
          <button className="photo-open" onClick={() => setSelected(item.src)} aria-label={`Open ${item.alt}`}>
            <img src={item.src} alt={item.alt} loading={i < 6 ? "eager" : "lazy"} decoding="async" />
          </button>
          <button className="photo-heart" aria-label={`Favorite ${item.alt}`} aria-pressed={favorites.includes(item.src)} onClick={() => toggle(item.src)}><Heart filled={favorites.includes(item.src)} /></button>
        </div>)}
      </div>
      {!visible.length && <p className="gallery-empty">Your favorites will appear here. Tap a heart to save a photo.</p>}
      <p className="gallery-caption">A little of us, through your lens.</p>
      <dialog ref={dialog} className="gallery-viewer" aria-label="Community photo viewer" onCancel={() => setSelected(null)} onKeyDown={event => {
        if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
        if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
      }}>
        {photo && <>
          <div className="gallery-viewer-top"><span aria-live="polite">{index + 1} / {photos.length}</span><button onClick={() => setSelected(null)} autoFocus>Done</button></div>
          <div className="gallery-stage" onTouchStart={event => { touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }} onTouchEnd={event => {
            if (!touch.current) return;
            const dx = event.changedTouches[0].clientX - touch.current.x;
            const dy = event.changedTouches[0].clientY - touch.current.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
            touch.current = null;
          }}>
            <img src={photo.src} alt={photo.alt} draggable="false" />
          </div>
          <div className="gallery-viewer-controls"><button aria-label="Previous photo" onClick={() => move(-1)}>‹</button><button aria-label="Favorite current photo" aria-pressed={favorites.includes(photo.src)} onClick={() => toggle(photo.src)}><Heart filled={favorites.includes(photo.src)} /></button><button aria-label="Next photo" onClick={() => move(1)}>›</button></div>
          <div className="gallery-filmstrip" aria-label="Photo thumbnails">{photos.map((item, i) => <button key={item.src} aria-label={`View photo ${i + 1}`} aria-current={selected === item.src ? "true" : undefined} onClick={() => setSelected(item.src)}><img src={item.src} alt="" /></button>)}</div>
        </>}
      </dialog>
    </main>
  );
}
