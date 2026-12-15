import { profile } from "../content.ts";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="logo">Shereen Ashraf</div>
        <div className="fl">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#journey">Journey</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="soc">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            in
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            gh
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            @
          </a>
        </div>
      </div>
    </footer>
  );
}
