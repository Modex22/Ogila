import React, { useEffect, useRef, useState } from "react";
import { sections } from "../../data/storefront.js";
import { collectionPath } from "../../utils/routes.js";
import AppLink from "../common/AppLink.jsx";
import Icon from "../common/Icon.jsx";

export default function Hero() {
  const [autoPlay] = useState(() =>
    typeof window === "undefined" ||
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [playing, setPlaying] = useState(false);
  const [clipIndex, setClipIndex] = useState(0);
  const wantsPlayback = useRef(autoPlay);
  const media = useRef(null);
  const { video, poster } = sections[0].campaign;
  // The original second clip includes a black tail after its last picture frame.
  const playlist = [video, "/assets/ogila-hero-02-trimmed.mp4"];

  useEffect(() => {
    const player = media.current;
    player.muted = true;
    player.volume = 0;
    if (wantsPlayback.current) player.play().catch(() => setPlaying(false));
  }, [clipIndex]);

  function togglePlayback() {
    const player = media.current;
    if (!player) return;
    if (player.paused) {
      wantsPlayback.current = true;
      player.muted = true;
      player.play().catch(() => setPlaying(false));
    } else {
      wantsPlayback.current = false;
      player.pause();
    }
  }

  return (
    <section className="hero" data-section="hero">
      <AppLink
        to={collectionPath("bags", "Shop All")}
        className="hero-link"
        aria-label="Shop bags"
      >
        <video
          ref={media}
          className="hero-media"
          src={playlist[clipIndex]}
          poster={poster}
          aria-label="OGILA campaign video"
          autoPlay={autoPlay}
          muted
          playsInline
          preload="auto"
          onEnded={() => setClipIndex(index => (index + 1) % playlist.length)}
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
        <AppLink to={collectionPath("bags", "Shop All")}>SHOP NOW <Icon name="play" size={12} /></AppLink>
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
