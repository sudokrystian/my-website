import { FiArrowUpRight } from "react-icons/fi";
import PageMeta from "../../components/page-meta/PageMeta";
import PhoneTerminal from "./components/PhoneTerminal";
import "./styles/contact.scss";

const channels = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/krystian-gołuch-6996aa128",
  },
  { name: "WhatsApp", url: "https://wa.me/4591980198" },
  { name: "Messenger", url: "https://m.me/sudokrystian" },
];

export default function Contact() {
  return (
    <main className="contact-page orbit-page">
      <PageMeta
        title="Contact"
        description="Get in touch with Krystian via LinkedIn, WhatsApp, or Messenger."
      />
      <div className="contact-content">
        <h1 className="orbit-title">Contact me</h1>
        <p>Have a question, an interesting project or just want to say hi?</p>
        <ul>
          {channels.map(({ name, url }) => (
            <li key={name}>
              <a href={url} target="_blank" rel="noreferrer">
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
