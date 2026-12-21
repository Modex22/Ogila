import React from "react";
import { useStore } from "../../context/StoreContext.jsx";
export default function AppLink({ to, children, ...props }) {
  const { go } = useStore();
  return (
    <a
      href={to}
      onClick={(event) => {
        if (
          !event.ctrlKey &&
          !event.metaKey &&
          !event.shiftKey &&
          !event.altKey &&
          event.button === 0
        ) {
          event.preventDefault();
          go(to);
        }
      }}
      {...props}
    >
      {children}
    </a>
  );
}
