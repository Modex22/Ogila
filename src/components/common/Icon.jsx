import React from "react";

export default function Icon({ name }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      aria-hidden="true"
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
      ) : name === "user" ? (
        <>
          <circle cx="12" cy="6" r="3" />
          <path d="M5 21v-3a7 7 0 0 1 14 0v3H5Z" />
        </>
      ) : name === "menu" ? (
        <path d="M3 7h18M3 16h18" />
      ) : (
        <path d="m5 5 14 14M19 5 5 19" />
      )}
    </svg>
  );
}
