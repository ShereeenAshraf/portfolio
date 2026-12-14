import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { nav } from "../content.ts";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("about");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const menuId = useId();
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const marker = window.scrollY + 160;
      let current = "";
      for (const item of nav) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= marker) current = item.id;
      }
      setActive(current);
    };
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
    const media = window.matchMedia("(min-width: 980px)");
    const onChange = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <motion.header
        className={scrolled ? "site-nav is-scrolled" : "site-nav"}
        initial={reduced ? false : { opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reduced ? 0 : 2.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <a className="brand" href="#top">
          <span className="monogram">
            SA<span className="mono-dot">.</span>
          </span>
          <span className="sr-only">Shereen Ashraf</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary">
          <ul>
            {nav.map((item) => (
              <li key={item.id}>
                <a className={active === item.id ? "is-active" : ""} href={item.href}>
                  {item.label}
                  {active === item.id ? (
                    <motion.span layoutId="nav-line" className="nav-line" />
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-outline nav-connect" href="#contact">
          Let's connect <ArrowUpRight className="ui-icon" size={14} strokeWidth={1.5} aria-hidden="true" />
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
        <span className="nav-progress" ref={progressRef} aria-hidden="true" />
      </motion.header>
      <div id={menuId} className={open ? "mobile-menu is-open" : "mobile-menu"} hidden={!open} inert={!open}>
        <nav aria-label="Mobile">
          <ul>
            {nav.map((item, index) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  ref={index === 0 ? firstLinkRef : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-outline" href="#contact" onClick={() => setOpen(false)}>
            Let's connect <ArrowUpRight className="ui-icon" size={14} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </>
  );
}
