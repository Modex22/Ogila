import React from "react";
import Icon from "../common/Icon.jsx";
import { useStore } from "../../context/StoreContext.jsx";
import QuickAddPanel from "./QuickAddPanel.jsx";
import SearchPanel from "./SearchPanel.jsx";
import BagPanel from "./BagPanel.jsx";
import RegionPanel from "./RegionPanel.jsx";
import AccountPanel from "./AccountPanel.jsx";
import MobileMenuPanel from "./MobileMenuPanel.jsx";
const panels = {
  search: SearchPanel,
  bag: BagPanel,
  region: RegionPanel,
  account: AccountPanel,
  menu: MobileMenuPanel,
};
export default function StorePanels() {
  const { panel, quick, close } = useStore();
  if (!panel && !quick) return null;
  const Content = quick ? QuickAddPanel : panels[panel] || MobileMenuPanel;
  return (
    <div className="overlay" onClick={close}>
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-label={quick ? "Choose size" : panel}
        onClick={(event) => event.stopPropagation()}
      >
        <button className="close" aria-label="Close" autoFocus onClick={close}>
          <Icon name="close" />
        </button>
        <Content />
      </aside>
    </div>
  );
}
