import { useEffect, useRef, useState } from "react";
import CloseMenu from "../../assets/x.svg?react";
import MenuIcon from "../../assets/menu.svg?react";
import { Link, NavLink, useLocation, useMatch } from "react-router-dom";
import logo from "../../assets/logo/SK_LOGO-02.svg";
import "./header.scss";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Work experience" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/other-projects", label: "Other projects" },
  { to: "/games", label: "Games" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const { pathname } = useLocation();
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
      aria-label="Main"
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
      <Link to="/" className="site-brand" onClick={() => setOpen(false)}>
        <img src={logo} alt="sudokrystian home" />
      </Link>
      <button
        ref={toggle}
        className="mobile-menu"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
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
              to={to}
              end
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ||
                (viewingBooks && to === "/other-projects") ||
                (viewingProject && to === "/portfolio") ||
                (viewingGame && to === "/games")
                  ? "active-link"
                  : undefined
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
