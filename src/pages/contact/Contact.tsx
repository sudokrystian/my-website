import { useTranslation } from "react-i18next";
import { useState } from "react";
import { FaFacebookMessenger, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import PageMeta from "../../components/page-meta/PageMeta";
import { socialLinks } from "../../shared/data/socialLinks";
import Antenna from "./components/Antenna";
import PhoneTerminal from "./components/PhoneTerminal";
import "./styles/contact.scss";

const channels = [
  { name: "LinkedIn", icon: FaLinkedin },
  { name: "WhatsApp", icon: FaWhatsapp },
  { name: "Messenger", icon: FaFacebookMessenger },
] as const;

type Channel = (typeof channels)[number]["name"];
export default function Contact() {
  const { t } = useTranslation("contact");
  const [hover, setHover] = useState<Channel>();
  const [focus, setFocus] = useState<Channel>();
  return (
    <main className="contact-page orbit-page">
      <PageMeta title={t("metaTitle")} description={t("description")} />
      <Antenna channel={hover ?? focus} />
      <div className="contact-content">
        <h1 className="orbit-title">{t("heading")}</h1>
        <p>{t("intro")}</p>
        <ul className="contact-channels">
          {channels.map(({ name, icon: Icon }) => (
            <li key={name}>
              <a
                data-channel={name}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "touch") setHover(name);
                }}
                onPointerLeave={() => setHover(undefined)}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible"))
                    setFocus(name);
                }}
                onBlur={() => setFocus(undefined)}
                href={socialLinks[name]}
                target="_blank"
                rel="noreferrer"
              >
                <Icon aria-hidden="true" />
                {name} <FiArrowUpRight aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <p>{t("reply")}</p>
        <PhoneTerminal />
      </div>
    </main>
  );
}
