import { useLanguage } from "../../shared/language/language";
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
  const { pl } = useLanguage();
  const [hover, setHover] = useState<Channel>();
  const [focus, setFocus] = useState<Channel>();
  return (
    <main className="contact-page orbit-page">
      <PageMeta
        title={pl ? "Kontakt" : "Contact"}
        description={
          pl
            ? "Skontaktuj się ze mną przez LinkedIn, WhatsApp lub Messenger."
            : "Get in touch with Krystian via LinkedIn, WhatsApp, or Messenger."
        }
      />
      <Antenna channel={hover ?? focus} />
      <div className="contact-content">
        <h1 className="orbit-title">{pl ? "Kontakt" : "Contact me"}</h1>
        <p>
          {pl
            ? "Masz pytanie, ciekawy projekt albo po prostu chcesz się przywitać?"
            : "Have a question, an interesting project or just want to say hi?"}
        </p>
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
        <p>
          {pl
            ? "Odpiszę, jak tylko będę mógł."
            : "I’ll get back to you as soon as I can."}
        </p>
        <PhoneTerminal />
      </div>
    </main>
  );
}
