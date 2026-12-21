import React, { createContext, useContext, useState, useEffect } from "react";
import { products } from "../data/storefront.js";
import { useDialogFocus } from "../hooks/useDialogFocus.js";
const StoreContext = createContext(null);
export function StoreProvider({ children }) {
  const [url, setUrl] = useState(() => location.pathname),
    [menu, setMenu] = useState(""),
    [panel, setPanel] = useState(""),
    [query, setQuery] = useState(""),
    [region, setRegion] = useState("Nigeria · NGN"),
    [bag, setBag] = useState(() => {
      try {
        return JSON.parse(localStorage.getItem("afends-bag")) || [];
      } catch {
        return [];
      }
    }),
    [quick, setQuick] = useState(null),
    [size, setSize] = useState(""),
    [notice, setNotice] = useState("");
  const home = url === "/";
  const current = products.find((p) => p.href === url);
  const close = () => {
    setPanel("");
    setMenu("");
    setQuick(null);
    setNotice("");
  };
  function go(href) {
    history.pushState({}, "", href);
    setUrl(href);
    close();
    window.scrollTo(0, 0);
  }
  useEffect(() => {
    const pop = () => {
      setUrl(location.pathname);
      close();
    };
    const esc = (e) => {
      if (e.key === "Escape") close();
    };
    addEventListener("popstate", pop);
    addEventListener("keydown", esc);
    return () => {
      removeEventListener("popstate", pop);
      removeEventListener("keydown", esc);
    };
  }, []);
  useEffect(() => {
    localStorage.setItem("afends-bag", JSON.stringify(bag));
  }, [bag]);
  useDialogFocus(Boolean(panel || quick));
  function add(p, selected) {
    if (!selected) {
      setNotice("Please select a size.");
      return;
    }
    setBag((old) => {
      const found = old.find((x) => x.id === p.id && x.size === selected);
      return found
        ? old.map((x) => (x === found ? { ...x, qty: x.qty + 1 } : x))
        : [...old, { id: p.id, size: selected, qty: 1 }];
    });
    setQuick(null);
    setPanel("bag");
    setNotice("");
  }

  return (
    <StoreContext.Provider
      value={{
        url,
        home,
        current,
        menu,
        setMenu,
        panel,
        setPanel,
        query,
        setQuery,
        region,
        setRegion,
        bag,
        setBag,
        quick,
        setQuick,
        size,
        setSize,
        notice,
        setNotice,
        go,
        close,
        add,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}
export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore requires StoreProvider");
  return value;
}
