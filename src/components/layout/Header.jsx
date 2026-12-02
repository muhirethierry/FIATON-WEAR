import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { SITE, NAV_LINKS } from "../../config/site";
import { chatLink } from "../../utils/whatsapp";
import { useCart } from "../../context/CartContext";
import Button from "../ui/Button";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const { cartCount, wishlist } = useCart();
  const location = useLocation();
  const close = () => setOpen(false);

  useEffect(() => {
    setActiveSection(null);
    if (location.pathname !== "/") return undefined;

    const updateActiveSection = () => {
      const marker = window.scrollY + document.querySelector(".header").offsetHeight + 12;
      const sections = NAV_LINKS
        .filter((link) => link.to.startsWith("/#"))
        .map((link) => link.to.slice(2))
        .map((id) => document.getElementById(id))
        .filter(Boolean);
      const current = sections.filter((section) => section.offsetTop <= marker).at(-1);
      setActiveSection(current?.id || null);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [location.pathname]);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={close}>
          <img src="/logo.png" alt={`${SITE.name} logo`} />
          <span>Fiston <b>Wear</b></span>
        </Link>

        <nav className={open ? "nav open" : "nav"}>
          {NAV_LINKS.map((l) => (
            l.to.startsWith("/#") ? (
              <Link
                key={l.to}
                to={l.to}
                className={location.hash === l.to.slice(1) || activeSection === l.to.slice(2) ? "active" : undefined}
                aria-current={location.hash === l.to.slice(1) || activeSection === l.to.slice(2) ? "location" : undefined}
                onClick={close}
              >
                {l.label}
              </Link>
            ) : (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) => isActive && !activeSection && !location.hash ? "active" : undefined}
                onClick={close}
              >
                {l.label}
              </NavLink>
            )
          ))}
        </nav>

        <div className="header-actions">
          <Link to="/wishlist" className="icon-btn" aria-label="Wishlist">
            ♡
            {wishlist.length > 0 && <span className="count-badge">{wishlist.length}</span>}
          </Link>
          <Link to="/cart" className="icon-btn" aria-label="Cart">
            🛒
            {cartCount > 0 && <span className="count-badge">{cartCount}</span>}
          </Link>
          <Button href={chatLink()} external>WhatsApp</Button>
          <button className="menu-btn" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
        </div>
      </div>
    </header>
  );
}