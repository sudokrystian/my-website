import { useLanguage } from "../../../shared/language/language";
import { FiGlobe } from "react-icons/fi";
import phone from "../assets/phone-booth.webp";
import "../styles/phone-terminal.scss";

export default function PhoneTerminal() {
  const { pl } = useLanguage();
  return (
    <figure className="phone-terminal">
      <div className="terminal-status">
        {pl ? "Nawiązano połączenie" : "Signal established"}
        <span aria-hidden="true" />
      </div>
      <div className="terminal-photo">
        <img
          src={phone}
          alt={
            pl
              ? "Uśmiechnięty Krystian ze słuchawką telefonu w budce telefonicznej"
              : "Krystian smiling with a public telephone receiver in his hand"
          }
          width="480"
          height="1039"
        />
      </div>
      <figcaption>
        <strong>
          {pl
            ? "Zaawansowana technologia komunikacyjna"
            : "Advanced communication technology"}
        </strong>
        <em>
          {pl
            ? "Działa nawet wtedy, gdy satelity zawodzą."
            : "Still works when the satellites are down."}
        </em>
        <span>
          <FiGlobe aria-hidden="true" />{" "}
          {pl ? "Krystian · Ziemia" : "Krystian · Earth"}
        </span>
      </figcaption>
    </figure>
  );
}
