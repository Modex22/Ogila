import React from "react";
import { useState } from "react";
import Icon from "../common/Icon.jsx";
export default function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <p>Sign up to be the first to know about new drops and sales.</p>
      <input aria-label="First name" placeholder="First Name" required />
      <input aria-label="Email" type="email" placeholder="Email" required />
      <div className="interests">
        <label>
          <input type="checkbox" /> Womens
        </label>
        <label>
          <input type="checkbox" /> Mens
        </label>
      </div>
      <button className="black" type="submit">
        SIGN UP <Icon name="play" size={12} />
      </button>
      {done && (
        <p role="status">
          Preview only — your details have not been submitted.
        </p>
      )}
    </form>
  );
}
