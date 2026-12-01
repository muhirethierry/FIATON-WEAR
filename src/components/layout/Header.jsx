import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { SITE, NAV_LINKS } from "../../config/site";
import { chatLink } from "../../utils/whatsapp";
import { useCart } from "../../context/CartContext";
import Button from "../ui/Button";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { cartCount, wishlist } = useCart();
  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={close}>
          <img src="/logo.png" alt={`${SITE.name} logo`} />
          <span>Fiston <b>Wear</b></span>
        </Link>

        <nav className={open ? "nav open" : "nav"}>
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} onClick={close}>
              {l.label}
            </NavLink>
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