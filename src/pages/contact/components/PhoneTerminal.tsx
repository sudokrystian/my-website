import { FiGlobe } from "react-icons/fi";
import phone from "../assets/phone-booth.webp";
import "../styles/phone-terminal.scss";

export default function PhoneTerminal() {
  return (
    <figure className="phone-terminal">
      <div className="terminal-status">
        Signal established
        <span aria-hidden="true" />
      </div>
      <div className="terminal-photo">
        <img
          src={phone}
          alt="Krystian smiling with a public telephone receiver in his hand"
          width="480"
          height="1039"
        />
      </div>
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
