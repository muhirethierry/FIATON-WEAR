import { SITE } from "../config/site";
import { chatLink } from "../utils/whatsapp";
import Button from "../components/ui/Button";

export default function Contact() {
  return (
    <section className="section container">
      <h1 className="page-title">Contact <span className="accent">us</span></h1>
      <div className="features">
        <div className="feature">
          <span className="feature-icon">📞</span>
          <h3>Phone / WhatsApp</h3>
          <p>{SITE.phoneDisplay}</p>
        </div>
        <div className="feature">
          <span className="feature-icon">📍</span>
          <h3>Location</h3>
          <p>{SITE.city}</p>
        </div>
        <div className="feature">
          <span className="feature-icon">🕒</span>
          <h3>Opening hours</h3>
          <p>{SITE.hours}</p>
        </div>
      </div>
      <div className="center">
        <Button href={chatLink()} external>Chat on WhatsApp</Button>
      </div>
    </section>
  );
}