import React from "react";

export default function Icon({ name, size = 22, className = "" }) {
  return (
    <svg
      className={`icon${className ? ` ${className}` : ""}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {name === "search" ? (
        <>
          <circle cx="10" cy="10" r="6.5" />
          <path d="m15 15 6 6" />
        </>
      ) : name === "bag" ? (
        <>
          <path d="M5 8h14l1 13H4L5 8Z" />
          <path d="M8 8V6a4 4 0 0 1 8 0v2" />
        </>
      ) : name === "menu" ? (
        <path d="M3 7h18M3 16h18" />
      ) : name === "external" ? (
        <path d="M6 18 18 6M7 6h11v11" />
      ) : name === "arrow-right" ? (
        <path d="M4 12h16m-6-6 6 6-6 6" />
      ) : name === "chevron-down" ? (
        <path d="m6 9 6 6 6-6" />
      ) : name === "play" ? (
        <path d="m8 5 11 7-11 7V5Z" fill="currentColor" stroke="none" />
      ) : name === "pause" ? (
        <path d="M8 5v14M16 5v14" strokeWidth="3" />
      ) : name === "plus" ? (
        <path d="M5 12h14M12 5v14" />
      ) : name === "minus" ? (
        <path d="M5 12h14" />
      ) : name === "check" ? (
        <path d="m4 12 5 5L20 6" />
      ) : name === "mastercard" ? (
        <>
          <circle cx="8" cy="12" r="6" fill="currentColor" stroke="none" />
          <circle cx="16" cy="12" r="6" fill="currentColor" stroke="none" opacity=".65" />
        </>
      ) : name === "card" ? (
        <>
          <rect x="2.5" y="5" width="19" height="14" rx="2" />
          <path d="M3 9h18M6 15h4" />
        </>
      ) : name === "bank" ? (
        <>
          <path d="m3 8 9-5 9 5H3ZM5 11v7m7-7v7m7-7v7M3 21h18" />
        </>
      ) : name === "phone" ? (
        <>
          <rect x="6" y="2" width="12" height="20" rx="2" />
          <path d="M10 5h4M11 19h2" />
        </>
      ) : name === "apple" ? (
        <path d="M16 5c1-1 1.5-2 1.4-3-1.2.1-2.5.8-3.3 1.7-.8.8-1.3 1.9-1.2 3 1.2.1 2.3-.6 3.1-1.7ZM19.5 15.6c-.4 1-1 2.1-1.8 3.2-.8 1.1-1.7 2.3-3 2.3-1.2 0-1.5-.7-3-.7s-1.8.7-2.9.7c-1.3 0-2.2-1.1-3.1-2.3C3.8 16.3 2.5 12.6 3.5 10c.7-1.9 2.2-3.1 4-3.1 1.3 0 2.2.8 3 .8.8 0 1.9-.9 3.4-.8 1.3 0 2.5.6 3.3 1.7-2.8 1.6-2.4 5.2.3 6.5.6.4 1.3.6 2 .5Z" fill="currentColor" stroke="none" />
      ) : (
        <path d="m5 5 14 14M19 5 5 19" />
      )}
    </svg>
  );
}
