import React from "react";

import { useStore } from "../../context/StoreContext.jsx";
export default function AccountPanel() {
  const { close } = useStore();
  return (
    <>
      <h2>YOUR ACCOUNT</h2>
      <p>Account services are not connected in this local preview.</p>
      <button className="black" onClick={close}>
        CONTINUE EXPLORING
      </button>
    </>
  );
}
