import React from "react";

// Original vector artwork, coloured by the site's shared green text token.
export default function ValueIcon({ name }) {
  return (
    <svg
      className="value-icon"
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {name === "community" ? (
        <>
          <circle cx="32" cy="17" r="7" fill="currentColor" stroke="none" />
          <circle cx="13" cy="24" r="5.5" fill="currentColor" stroke="none" />
          <circle cx="51" cy="24" r="5.5" fill="currentColor" stroke="none" />
          <path d="M21 43v-5a11 11 0 0 1 22 0v5M5 44v-4a8 8 0 0 1 12-7M59 44v-4a8 8 0 0 0-12-7" />
          <path d="M9 49c13 10 33 10 46 0M24 44l8 6 8-6" />
        </>
      ) : name === "recycling" ? (
        <>
          <path d="m23 19 5-8a5 5 0 0 1 8 0l9 15M47 34l6 10a5 5 0 0 1-4 7H31M22 51H12a5 5 0 0 1-4-7l10-17" />
          <path d="m34 24 12 5 2-13M39 43l-9 8 9 8M8 30l11-7 5 12" />
        </>
      ) : name === "resourcefulness" ? (
        <>
          <path d="M23 44v-2c0-5-9-8-9-19a18 18 0 0 1 36 0c0 11-9 14-9 19v2Z" />
          <path d="M24 51h16M28 57h8M32 43V31M32 33c-10 0-12-6-12-11 9 0 12 4 12 11ZM32 29c0-8 5-11 11-11 0 8-5 11-11 11Z" />
          <path d="M5 19H2M62 19h-3M9 7 6 4M55 7l3-3" strokeWidth="3" />
        </>
      ) : name === "reuse" ? (
        <>
          <path d="M13 22h38l4 33H9l4-33Z" />
          <path d="M23 25V16a9 9 0 0 1 18 0v9" />
          <path d="M40 38a9 9 0 0 0-16-2M24 44a9 9 0 0 0 16 2" strokeWidth="3" />
          <path d="M23 30v7h7M41 51v-7h-7" strokeWidth="3" />
        </>
      ) : (
        <>
          <path d="m13 36 23-23 11 11-23 23-15 4 4-15Z" />
          <path d="m30 19 11 11M13 36l11 11M17 43l19-19" />
          <path d="m48 5 2.5 7.5L58 15l-7.5 2.5L48 25l-2.5-7.5L38 15l7.5-2.5L48 5Z" fill="currentColor" stroke="none" />
          <path d="M45 45v12M39 51h12M9 13v8M5 17h8" strokeWidth="3" />
        </>
      )}
    </svg>
  );
}
