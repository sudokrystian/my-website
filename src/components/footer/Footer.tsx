import {
  FaLinkedin,
  FaWhatsappSquare,
  FaFacebookSquare,
  FaGithubSquare,
  FaGitlab,
} from "react-icons/fa";
import { socialLinks } from "../../shared/data/socialLinks";
import "./footer.scss";

const Footer = () => {
  return (
    <footer className="site-footer">
      <a
        href={socialLinks.LinkedIn}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
      >
        <FaLinkedin className="footer-icon" />
      </a>
      <a
        href={socialLinks.WhatsApp}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
      >
        <FaWhatsappSquare className="footer-icon" />
      </a>
      <a
        href={socialLinks.Facebook}
        target="_blank"
        rel="noreferrer"
        aria-label="Facebook"
      >
        <FaFacebookSquare className="footer-icon" />
      </a>
      <a
        href={socialLinks.GitHub}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
      >
        <FaGithubSquare className="footer-icon" />
      </a>
      <a
        href={socialLinks.GitLab}
        target="_blank"
        rel="noreferrer"
        aria-label="GitLab"
      >
        <FaGitlab className="footer-icon" />
      </a>
    </footer>
  );
};

export default Footer;
