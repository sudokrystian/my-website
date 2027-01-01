import { useTranslation } from "react-i18next";
import { FiGlobe } from "react-icons/fi";
import phone from "../assets/phone-booth.webp";
import "../styles/phone-terminal.scss";

export default function PhoneTerminal() {
  const { t } = useTranslation("contact", { keyPrefix: "phone" });
  return (
    <figure className="phone-terminal">
      <div className="terminal-status">
        {t("status")}
        <span aria-hidden="true" />
      </div>
      <div className="terminal-photo">
        <img src={phone} alt={t("alt")} width="480" height="1039" />
      </div>
      <figcaption>
        <strong>{t("heading")}</strong>
        <em>{t("caption")}</em>
        <span>
          <FiGlobe aria-hidden="true" /> {t("location")}
        </span>
      </figcaption>
    </figure>
  );
}
