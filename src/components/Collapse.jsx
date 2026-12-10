
import { useState } from "react";
import "../styles/Collapse.scss";

function Apropos({ title, children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`apropos ${isOpen ? "open" : ""}`}>
      <div className="apropos__header">
        <span>{title}</span>

        <button
          className="apropos__arrow"
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Fermer" : "Ouvrir"}
        >
          <span></span>
        </button>
      </div>

      <div className="apropos__content">
        <div className="apropos__content-inner">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Apropos;
