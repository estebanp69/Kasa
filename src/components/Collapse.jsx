import { useState } from "react";
import "../styles/Collapse.scss";

function Apropos({ title, children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`apropos ${isOpen ? "open" : ""}`}>

      <button
        className="apropos__header"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        type="button"
      >
        <span>{title}</span>

        <span className="apropos__arrow"></span>
      </button>

      <div className="apropos__content">
        <div className="apropos__content-inner">
          {children}
        </div>
      </div>

    </div>
  );
}

export default Apropos;
