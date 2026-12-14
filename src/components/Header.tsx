import { useEffect, useId, useRef, useState } from "react";
import { nav, profile } from "../content.ts";

const cvHref = `${import.meta.env.BASE_URL}cv.pdf`;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 960px)");
    const onChange = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <a className="wordmark" href="#top">
        <span className="sr-only">{profile.name}, home</span>
        <span aria-hidden="true">Sherry</span>
      </a>

      <nav className="desktop-nav" aria-label="Primary">
        <ul>
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <a className="header-cv" href={cvHref} download="Shereen-Ashraf-CV.pdf">
        Download CV
      </a>

      <button
        ref={buttonRef}
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <span className="menu-toggle-lines" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>
    </header>

    <div
      id={menuId}
      className={open ? "mobile-menu is-open" : "mobile-menu"}
      inert={!open}
      hidden={!open}
    >
      <nav aria-label="Mobile">
        <ul>
          {nav.map((item, index) => (
            <li key={item.href}>
              <a
                href={item.href}
                ref={index === 0 ? firstLinkRef : undefined}
                onClick={close}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="btn btn-primary" href={cvHref} download="Shereen-Ashraf-CV.pdf" onClick={close}>
          Download CV
        </a>
      </nav>
    </div>
    </>
  );
}
