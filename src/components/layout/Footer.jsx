import { Link } from "react-router-dom";
import { SITE, NAV_LINKS } from "../../config/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <h4>Fiston <span className="accent">Wear</span></h4>
          <p>{SITE.tagline}</p>
        </div>
        <div>
          <h5>Pages</h5>
          {NAV_LINKS.map((l) => (
            <Link key={l.to} to={l.to}>{l.label}</Link>
          ))}
        </div>
        <div>
          <h5>Visit us</h5>
          <p>📍 {SITE.city}</p>
          <p>🕒 {SITE.hours}</p>
          <p>📞 {SITE.phoneDisplay}</p>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
    </footer>
  );
}