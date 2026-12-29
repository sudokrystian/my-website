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

export default function Contact() {
  return (
    <main className="contact-page orbit-page">
      <PageMeta
        title="Contact"
        description="Get in touch with Krystian via LinkedIn, WhatsApp, or Messenger."
      />
      <Antenna />
      <div className="contact-content">
        <h1 className="orbit-title">Contact me</h1>
        <p>Have a question, an interesting project or just want to say hi?</p>
        <ul className="contact-channels">
          {channels.map(({ name, icon: Icon }) => (
            <li key={name}>
              <a
                data-channel={name}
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
        <p>I’ll get back to you as soon as I can.</p>
        <PhoneTerminal />
      </div>
    </main>
  );
}
