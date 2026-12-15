import { useEffect, useState } from "react";

const links = [
  { id: "home", href: "#top", label: "Home" },
  { id: "work", href: "#work", label: "Work" },
  { id: "about", href: "#about", label: "About" },
  { id: "journey", href: "#journey", label: "Journey" },
  { id: "contact", href: "#contact", label: "Contact" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      const mark = window.scrollY + 160;
      let current = "home";
      for (const id of ["work", "journey", "contact"] as const) {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= mark) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <nav>
      <div className="wrap">
        <a className="logo" href="#top" onClick={() => setOpen(false)}>
          SA<i>.</i>
        </a>
        <div className={open ? "links open" : "links"} id="site-links">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={active === link.id ? "on" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
        <a className="pill" href="#contact">
          Let’s connect <span className="nudge">↗</span>
        </a>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="site-links"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
      </div>
    </nav>
  );
}
