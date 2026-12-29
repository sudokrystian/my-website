import { useState } from "react";
import { FiGlobe } from "react-icons/fi";
import phone from "../assets/phone-booth.webp";
import "../styles/phone-terminal.scss";

export default function PhoneTerminal() {
  const [original, setOriginal] = useState(false);

  return (
    <figure className="phone-terminal">
      <div className="terminal-status">
        Signal established
        <span aria-hidden="true" />
      </div>
      <button
        type="button"
        aria-label="Show original photo"
        aria-pressed={original}
        title={original ? "Restore transmission effect" : "Show original photo"}
        onClick={() => setOriginal(!original)}
      >
        <img
          src={phone}
          alt="Krystian smiling with a public telephone receiver in his hand"
          width="480"
          height="1039"
        />
      </button>
      <figcaption>
        <strong>Advanced communication technology</strong>
        <em>Still works when the satellites are down.</em>
        <span>
          <FiGlobe aria-hidden="true" /> Krystian · Earth
        </span>
      </figcaption>
    </figure>
  );
}
