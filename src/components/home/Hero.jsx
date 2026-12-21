import React, { useRef, useState } from "react";
import { sections } from "../../data/storefront.js";
import AppLink from "../common/AppLink.jsx";
import Icon from "../common/Icon.jsx";

export default function Hero() {
  const [autoPlay] = useState(() =>
    typeof window === "undefined" ||
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [playing, setPlaying] = useState(false);
  const media = useRef(null);
  const { video, poster } = sections[0].campaign;

  function togglePlayback() {
    const player = media.current;
    if (!player) return;
    if (player.paused) {
      player.muted = true;
      player.play().catch(() => setPlaying(false));
    } else {
      player.pause();
    }
  }

  return (
    <section className="hero" data-section="hero">
      <AppLink
        to="/collections/womens-new-arrivals"
        className="hero-link"
        aria-label="Shop new arrivals"
      >
        <video
          ref={media}
          className="hero-media"
          src={video}
          poster={poster}
          aria-label="OGILA campaign video"
          autoPlay={autoPlay}
          muted
          loop
          playsInline
          preload="auto"
          onLoadedMetadata={() => {
            media.current.muted = true;
            media.current.volume = 0;
          }}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      </AppLink>
      <div className="hero-copy">
        <h1>OGILA COMMUNITY</h1>
        <AppLink to="/collections/womens-new-arrivals">SHOP NOW <Icon name="play" size={12} /></AppLink>
      </div>
      <button
        className="pause-video"
        aria-label={
          playing ? "Pause campaign video" : "Play campaign video"
        }
        onClick={togglePlayback}
      >
        <Icon name={playing ? "pause" : "play"} size={16} />
      </button>
    </section>
  );
}
