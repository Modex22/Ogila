import React from "react";
import AppLink from "../common/AppLink.jsx";
import Icon from "../common/Icon.jsx";
import { products } from "../../data/storefront.js";

import { useStore } from "../../context/StoreContext.jsx";
export default function BagPanel() {
  const { bag, setBag, go, close } = useStore();
  return (
    <>
      <h2>YOUR BAG ({bag.reduce((n, x) => n + x.qty, 0)})</h2>
      {!bag.length ? (
        <>
          <p>Your bag is currently empty.</p>
          <button
            className="black"
            onClick={() => go("/collections/womens-new-arrivals")}
          >
            CONTINUE SHOPPING
          </button>
        </>
      ) : (
        <>
          {bag.map((x, i) => {
            const p = products.find((p) => p.id === x.id);
            return (
              p && (
                <div className="bag-item" key={x.id + x.size}>
                  <img src={p.images[0]} alt={p.name} />
                  <div>
                    <AppLink to={p.href}>{p.name}</AppLink>
                    <p>
                      Size: {x.size} · {p.price}
                    </p>
                    <button
                      aria-label={`Decrease quantity of ${p.name}`}
                      onClick={() =>
                        setBag(
                          bag.flatMap((b, j) =>
                            j !== i
                              ? [b]
                              : b.qty > 1
                                ? [{ ...b, qty: b.qty - 1 }]
                                : [],
                          ),
                        )
                      }
                    >
                      <Icon name="minus" size={16} />
                    </button>{" "}
                    {x.qty}{" "}
                    <button
                      aria-label={`Increase quantity of ${p.name}`}
                      onClick={() =>
                        setBag(
                          bag.map((b, j) =>
                            j === i ? { ...b, qty: b.qty + 1 } : b,
                          ),
                        )
                      }
                    >
                      <Icon name="plus" size={16} />
                    </button>
                    <button
                      className="remove"
                      onClick={() => setBag(bag.filter((_, j) => j !== i))}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )
            );
          })}
          <p className="preview-note">
            Local preview — checkout is not connected.
          </p>
          <button className="black" onClick={close}>
            CONTINUE SHOPPING
          </button>
        </>
      )}
    </>
  );
}
