import { SITE } from "../config/site";
import { chatLink } from "../utils/whatsapp";
import Button from "../components/ui/Button";
import ContactIcon from "../components/ui/ContactIcon";

export default function Contact() {
  const sendMessage = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const topic = String(form.get("topic") || "").trim();
    const message = String(form.get("message") || "").trim();
    if (!name || !message) return;

    window.location.assign(chatLink(`Hello Fiston Wear, my name is ${name}.\nTopic: ${topic}\n\n${message}`));
  };

  return (
    <section className="section container">
      <header className="contact-intro">
        <p className="contact-eyebrow">We’re here to help</p>
        <h1 className="page-title">Let’s <span className="accent">talk</span></h1>
        <p>Questions about an item, sizing, delivery, or an order? Choose a quick contact option or send us a message.</p>
      </header>

      <div className="contact-layout">
        <div className="contact-main">
          <div className="contact-options">
            <a className="contact-option contact-option-whatsapp" href={chatLink("Hello Fiston Wear, I have a question.")} target="_blank" rel="noreferrer">
              <span className="contact-option-icon"><ContactIcon name="whatsapp" label="WhatsApp" /></span>
              <span><strong>Chat on WhatsApp</strong><small>Fastest way to reach us</small></span>
              <span className="contact-arrow" aria-hidden="true">↗</span>
            </a>
            <a className="contact-option" href={`tel:${SITE.phoneHref}`}>
              <span className="contact-option-icon"><ContactIcon name="phone" label="Phone" /></span>
              <span><strong>Call us</strong><small>{SITE.phoneDisplay}</small></span>
              <span className="contact-arrow" aria-hidden="true">↗</span>
            </a>
            <a className="contact-option" href={SITE.mapUrl} target="_blank" rel="noreferrer">
              <span className="contact-option-icon"><ContactIcon name="location" label="Location" /></span>
              <span><strong>Find us in Kigali</strong><small>Open our location in Google Maps</small></span>
              <span className="contact-arrow" aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="contact-hours">
            <ContactIcon name="clock" label="Opening hours" />
            <div><strong>Opening hours</strong><p>{SITE.hours}</p></div>
          </div>
        </div>

        <form className="contact-form" onSubmit={sendMessage}>
          <div className="contact-form-heading">
            <span className="contact-form-icon"><ContactIcon name="send" label="Send a message" /></span>
            <div>
              <h2>Send us a message</h2>
              <p>This opens WhatsApp with your message ready to send.</p>
            </div>
          </div>
          <label htmlFor="contact-name">Your name</label>
          <input id="contact-name" name="name" autoComplete="name" placeholder="How should we address you?" required />
          <label htmlFor="contact-topic">What can we help with?</label>
          <select id="contact-topic" name="topic" defaultValue="Product question">
            <option>Product question</option>
            <option>Place an order</option>
            <option>Size and fit</option>
            <option>Delivery</option>
            <option>Other</option>
          </select>
          <label htmlFor="contact-message">Your message</label>
          <textarea id="contact-message" name="message" rows="4" placeholder="Tell us what you need..." required />
          <Button type="submit" full><ContactIcon name="whatsapp" label="" /> Continue to WhatsApp</Button>
        </form>
      </div>

      <div className="contact-note">
        <ContactIcon name="location" label="Location" />
        <p><strong>{SITE.name}</strong><br />{SITE.city}. Message us first and we’ll help confirm the best way to visit or arrange delivery.</p>
      </div>
    </section>
  );
}
