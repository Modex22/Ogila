import { useEffect } from "react";
export function useDialogFocus(active) {
  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    const previous = document.activeElement;
    const trap = (e) => {
      if (e.key !== "Tab" || !active) return;
      const items = [
        ...document.querySelectorAll(
          ".drawer button,.drawer a,.drawer input,.drawer select,.drawer summary",
        ),
      ].filter((x) => x.offsetParent !== null);
      const first = items[0],
        last = items.at(-1);
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", trap);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", trap);
      previous?.focus();
    };
  }, [active]);
}
