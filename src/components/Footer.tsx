import { profile } from "../content.ts";

const year = new Date().getFullYear();

export function Footer() {

  return (
    <footer className="site-footer">
      <p>
        © {year} {profile.name}
      </p>
      <p>Front-end developer · React & React Native · {profile.location}</p>
      <a href="#top">Back to top</a>
    </footer>
  );
}
