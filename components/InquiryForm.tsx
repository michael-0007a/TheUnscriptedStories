"use client";

import { useRef, useState } from "react";
import contact from "@/content/contact.json";
import {
  buildInquiryMessage,
  whatsappInquiryUrl,
  type Inquiry,
} from "@/lib/inquiry";
import { Icon } from "@/components/Icon";

const initial: Inquiry = {
  name: "",
  partner: "",
  email: "",
  phone: "",
  eventType: "Wedding",
  service: "Photography + film",
  date: "",
  endDate: "",
  flexible: false,
  city: "",
  venue: "",
  guests: "",
  events: "",
  budget: "Still exploring",
  referral: "",
  story: "",
};

export function InquiryForm() {
  const [details, setDetails] = useState<Inquiry>(initial);
  const [prepared, setPrepared] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const preview = useRef<HTMLDivElement>(null);
  const message = buildInquiryMessage(details, contact.greeting);
  const update = (name: keyof Inquiry, value: string | boolean) => {
    setDetails((previous) => ({ ...previous, [name]: value }));
    setPrepared(false);
    setCopyStatus("");
  };
  const field = (name: keyof Inquiry) => ({
    name,
    id: name,
    value: String(details[name]),
    onChange: (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      event.target.setCustomValidity("");
      update(name, event.target.value);
    },
  });

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopyStatus("Message copied.");
    } catch {
      setCopyStatus("Select the message below to copy it manually.");
    }
  }

  return (
    <div className="inquiry-layout content-shell">
      <form
        className="inquiry-form"
        onSubmit={(event) => {
          event.preventDefault();
          const phoneInput = event.currentTarget.elements.namedItem(
            "phone",
          ) as HTMLInputElement;
          phoneInput.setCustomValidity(
            /^[+0-9 ()-]+$/.test(details.phone) &&
              /^\d{7,15}$/.test(details.phone.replace(/\D/g, ""))
              ? ""
              : "Enter a valid phone number, including the country code.",
          );
          if (!event.currentTarget.reportValidity()) return;
          setPrepared(true);
          requestAnimationFrame(() => preview.current?.focus());
        }}
      >
        <p className="form-note">
          A few details help us get to know your day. Fields marked * are
          required.
        </p>
        <fieldset>
          <legend>
            <span>01</span> A little about you
          </legend>
          <div className="form-grid">
            <label htmlFor="name">
              Your name *
              <input
                {...field("name")}
                required
                pattern={".*\\S.*"}
                minLength={2}
                maxLength={100}
                autoComplete="name"
                placeholder="How should we call you?"
              />
            </label>
            <label htmlFor="partner">
              Partner’s name
              <input
                {...field("partner")}
                maxLength={100}
                placeholder="Your person’s name"
              />
            </label>
            <label htmlFor="email">
              Email address *
              <input
                {...field("email")}
                required
                type="email"
                maxLength={150}
                autoComplete="email"
                placeholder="you@example.com"
              />
            </label>
            <label htmlFor="phone">
              Phone / WhatsApp *
              <input
                {...field("phone")}
                required
                type="tel"
                minLength={7}
                maxLength={22}
                autoComplete="tel"
                placeholder="+91 and your number"
              />
            </label>
          </div>
        </fieldset>
        <fieldset>
          <legend>
            <span>02</span> The celebration
          </legend>
          <div className="form-grid">
            <label htmlFor="eventType">
              What are we celebrating? *
              <select {...field("eventType")}>
                {contact.eventTypes.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label htmlFor="service">
              What would you love? *
              <select {...field("service")}>
                {contact.services.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="checkbox-field full-field">
              <input
                type="checkbox"
                name="flexible"
                checked={details.flexible}
                onChange={(event) => update("flexible", event.target.checked)}
              />
              Our dates are flexible / still being decided
            </label>
            <label htmlFor="date">
              Event / start date{!details.flexible && " *"}
              <input
                {...field("date")}
                type="date"
                required={!details.flexible}
                disabled={details.flexible}
              />
            </label>
            <label htmlFor="endDate">
              Last day (for multi-day events)
              <input
                {...field("endDate")}
                type="date"
                min={details.date || undefined}
                disabled={details.flexible}
              />
            </label>
            <label htmlFor="city">
              City / destination *
              <input
                {...field("city")}
                required
                pattern={".*\\S.*"}
                minLength={2}
                maxLength={150}
                autoComplete="address-level2"
                placeholder="Where is it all happening?"
              />
            </label>
            <label htmlFor="venue">
              Venue, if chosen
              <input
                {...field("venue")}
                maxLength={150}
                placeholder="It’s okay if you’re still looking"
              />
            </label>
            <label htmlFor="guests">
              Approximate guest count
              <input
                {...field("guests")}
                type="number"
                min="1"
                max="100000"
                inputMode="numeric"
                placeholder="e.g. 150"
              />
            </label>
            <label htmlFor="events">
              Events / days of coverage
              <input
                {...field("events")}
                maxLength={180}
                placeholder="e.g. Mehendi + wedding, 2 days"
              />
            </label>
            <label htmlFor="budget">
              Your photography / film budget
              <select {...field("budget")}>
                {contact.budgets.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label htmlFor="referral">
              How did you find us?
              <input
                {...field("referral")}
                maxLength={100}
                placeholder="Instagram, a friend, a wedding…"
              />
            </label>
          </div>
        </fieldset>
        <fieldset>
          <legend>
            <span>03</span> The things that matter
          </legend>
          <label htmlFor="story">
            Tell us a little about your plans
            <textarea
              {...field("story")}
              rows={5}
              maxLength={1500}
              placeholder="Your story, the feeling of the day, must-have moments, questions — we’re all ears."
            />
          </label>
        </fieldset>
        <button type="submit" className="brand-button prepare-button">
          Prepare my WhatsApp inquiry{" "}
          <span aria-hidden="true">
            <Icon name="arrow-up-right" />
          </span>
        </button>
        <p className="form-note">
          You’ll review your message before opening WhatsApp. Nothing is sent
          automatically.
        </p>
      </form>
      <aside className="inquiry-aside">
        <div
          className="inquiry-preview"
          ref={preview}
          tabIndex={-1}
          aria-label="Your inquiry message"
        >
          <p className="eyebrow">A conversation starts here</p>
          <h2>
            Your day.
            <br />
            <em>In your words.</em>
          </h2>
          <p>
            We’ll turn your details into a ready-to-send message. Take a look,
            then let’s talk.
          </p>
          {prepared ? (
            <>
              <p className="message-ready" role="status">
                Your inquiry is ready to review.
              </p>
              <pre className="message-preview">{message}</pre>
              <a
                className="brand-button whatsapp-action"
                href={whatsappInquiryUrl(contact.whatsappNumber, message)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open WhatsApp{" "}
                <span aria-hidden="true">
                  <Icon name="arrow-up-right" />
                </span>
              </a>
              <div className="message-actions">
                <button type="button" onClick={copy}>
                  Copy message
                </button>
                <a
                  href={`mailto:${contact.email}?subject=${encodeURIComponent("Wedding inquiry — " + details.name.trim())}&body=${encodeURIComponent(message)}`}
                >
                  Use email instead
                </a>
              </div>
              <p role="status" className="copy-status">
                {copyStatus}
              </p>
            </>
          ) : (
            <div className="message-placeholder">
              <span aria-hidden="true">
                <Icon name="arrow-up-right" />
              </span>
              <p>
                Fill in your details and prepare your inquiry to preview the
                message here.
              </p>
            </div>
          )}
          <div className="direct-contact">
            <span>Prefer a quick hello?</span>
            <a
              href={`https://wa.me/${contact.whatsappNumber.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {contact.whatsappNumber} <Icon name="arrow-up-right" />
            </a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
        <noscript>
          <p className="form-note">
            The message builder needs JavaScript. You can still reach us using
            the phone or email links above.
          </p>
        </noscript>
      </aside>
    </div>
  );
}
