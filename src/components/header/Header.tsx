import { useLanguage } from "../../shared/language/language";
import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";
import CloseMenu from "../../assets/x.svg?react";
import MenuIcon from "../../assets/menu.svg?react";
import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
  useMatch,
} from "react-router-dom";
import logo from "../../assets/logo/SK_LOGO-02.svg";
import usFlag from "./assets/us.svg";
import polishFlag from "./assets/pl.svg";
import "./header.scss";

const flags = { en: usFlag, pl: polishFlag };

const navLinks = [
  { to: "/", label: "home" },
  { to: "/about", label: "about" },
  { to: "/experience", label: "experience" },
  { to: "/projects", label: "projects" },
  { to: "/games", label: "games" },
  { to: "/contact", label: "contact" },
] as const;

export default function Header() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const { language, url } = useLanguage();
  const { t } = useTranslation("common", { keyPrefix: "navigation" });
  const viewingBooks = useMatch("/books");
  const viewingProject = useMatch("/project/:id");
  const viewingGame = ["/tetris", "/froggers", "/gladius"].includes(pathname);
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    }
    function closeOnDesktop() {
      if (toggle.current?.offsetWidth === 0) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [open]);

  return (
    <nav
      ref={nav}
      className="site-nav"
      aria-label={t("main")}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <Link to={url("/")} className="site-brand" onClick={() => setOpen(false)}>
        <img src={logo} alt={t("brand")} />
      </Link>
      <div className="language-switch" role="group" aria-label={t("language")}>
        {(["en", "pl"] as const).map((code) => (
          <button
            type="button"
            key={code}
            lang={code}
            aria-label={t(`languages.${code}`)}
            aria-pressed={language === code}
            onClick={() => {
              setOpen(false);
              if (code === language) return;
              const query = new URLSearchParams(search);
              query.set("lang", code);
              navigate(
                { pathname, search: query.toString(), hash },
                { replace: true, preventScrollReset: true },
              );
            }}
          >
            <img src={flags[code]} alt="" width="24" height="16" />
            {code.toUpperCase()}
          </button>
        ))}
      </div>
      <button
        ref={toggle}
        className="mobile-menu"
        onClick={() => setOpen(!open)}
        aria-label={t(open ? "close" : "open")}
        aria-expanded={open}
        aria-controls="site-links"
      >
        {open ? (
          <CloseMenu aria-hidden="true" />
        ) : (
          <MenuIcon aria-hidden="true" />
        )}
      </button>
      <ul
        id="site-links"
        className={open ? "nav-options active" : "nav-options"}
      >
        {navLinks.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={url(to)}
              end
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ||
                ((viewingBooks || viewingProject) && to === "/projects") ||
                (viewingGame && to === "/games")
                  ? "active-link"
                  : undefined
              }
            >
              {t(label)}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
