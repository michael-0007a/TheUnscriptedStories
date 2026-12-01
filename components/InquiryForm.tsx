"use client";

import { useRef, useState } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import contact from "@/content/contact.json";
import {
  buildInquiryMessage,
  whatsappInquiryUrl,
  type Inquiry,
} from "@/lib/inquiry";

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
  guests: "",
  events: "",
  budget: "Still exploring",
  story: "",
};

// Each step validates only its own fields before moving on.
const steps: { title: string; fields: FieldPath<Inquiry>[] }[] = [
  { title: "About you", fields: ["name", "partner", "email", "phone"] },
  {
    title: "Your day",
    fields: ["eventType", "service", "flexible", "date", "endDate", "city"],
  },
  { title: "Anything else", fields: ["guests", "events", "budget", "story"] },
];

const hasText = (v: string) => v.trim().length > 0;

export function InquiryForm() {
  const [step, setStep] = useState(0);
  // The preview is valid only while it still matches the form: any edit hides it.
  const [preparedMessage, setPreparedMessage] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const preview = useRef<HTMLDivElement>(null);
  const stepHeading = useRef<HTMLLegendElement>(null);
  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors },
  } = useForm<Inquiry>({ defaultValues: initial, mode: "onTouched" });

  const details = watch();
  const message = buildInquiryMessage(details, contact.greeting);
  const prepared = preparedMessage === message;
  const last = step === steps.length - 1;

  const go = (next: number) => {
    setStep(next);
    requestAnimationFrame(() => stepHeading.current?.focus());
  };

  async function next() {
    if (await trigger(steps[step].fields, { shouldFocus: true })) go(step + 1);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopyStatus("Message copied.");
    } catch {
      setCopyStatus("Select the message below to copy it manually.");
    }
  }

  // Shared props for an input with an inline error under it.
  const described = (name: keyof Inquiry) => ({
    id: name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: keyof Inquiry) =>
    errors[name] && (
      <span className="field-error" id={`${name}-error`}>
        {errors[name]?.message}
      </span>
    );

  return (
    <div className="inquiry-layout content-shell">
      <form
        className="inquiry-form"
        noValidate
        onSubmit={(event) => {
          if (!last) {
            event.preventDefault();
            void next();
            return;
          }
          void handleSubmit(() => {
            setPreparedMessage(message);
            setCopyStatus("");
            requestAnimationFrame(() => preview.current?.focus());
          })(event);
        }}
      >
        <ol className="form-progress" aria-label="Steps">
          {steps.map((item, i) => (
            <li
              key={item.title}
              aria-current={i === step ? "step" : undefined}
              data-done={i < step || undefined}
            >
              <span>{i + 1}</span> {item.title}
            </li>
          ))}
        </ol>

        <fieldset key={step} className="form-step">
          <legend ref={stepHeading} tabIndex={-1}>
            {steps[step].title}
          </legend>

          {step === 0 && (
            <div className="form-grid">
              <label htmlFor="name">
                Your name
                <input
                  {...described("name")}
                  {...register("name", {
                    validate: (v) =>
                      v.trim().length >= 2 || "Tell us your name.",
                    maxLength: 100,
                  })}
                  autoComplete="name"
                />
                {error("name")}
              </label>
              <label htmlFor="partner">
                <span>
                  Your partner’s name <small>(optional)</small>
                </span>
                <input
                  {...described("partner")}
                  {...register("partner", { maxLength: 100 })}
                />
              </label>
              <label htmlFor="email">
                Email
                <input
                  {...described("email")}
                  {...register("email", {
                    required: "We need an email to reply to.",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "That email doesn’t look right.",
                    },
                    maxLength: 150,
                  })}
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                />
                {error("email")}
              </label>
              <label htmlFor="phone">
                Phone or WhatsApp
                <input
                  {...described("phone")}
                  {...register("phone", {
                    validate: (v) =>
                      (/^[+0-9 ()-]+$/.test(v) &&
                        /^\d{7,15}$/.test(v.replace(/\D/g, ""))) ||
                      "Add your number with the country code, like +91.",
                  })}
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                />
                {error("phone")}
              </label>
            </div>
          )}

          {step === 1 && (
            <div className="form-grid">
              <label htmlFor="eventType">
                What’s the occasion?
                <select id="eventType" {...register("eventType")}>
                  {contact.eventTypes.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label htmlFor="service">
                Photos, film, or both?
                <select id="service" {...register("service")}>
                  {contact.services.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              {!details.flexible && (
                <>
                  <label htmlFor="date">
                    The date
                    <input
                      {...described("date")}
                      {...register("date", {
                        validate: (v, all) =>
                          all.flexible ||
                          hasText(v) ||
                          "Pick a date, or tick the box below.",
                      })}
                      type="date"
                    />
                    {error("date")}
                  </label>
                  <label htmlFor="endDate">
                    <span>
                      Last day <small>(if it’s more than one)</small>
                    </span>
                    <input
                      {...described("endDate")}
                      {...register("endDate", {
                        validate: (v, all) =>
                          all.flexible ||
                          !v ||
                          !all.date ||
                          v >= all.date ||
                          "The last day can’t be before the first.",
                      })}
                      type="date"
                      min={details.date || undefined}
                    />
                    {error("endDate")}
                  </label>
                </>
              )}
              <label className="checkbox-field full-field">
                <input type="checkbox" {...register("flexible")} />
                We haven’t fixed a date yet
              </label>
              <label htmlFor="city" className="full-field">
                Where is it?
                <input
                  {...described("city")}
                  {...register("city", {
                    validate: (v) =>
                      v.trim().length >= 2 || "Tell us the city or place.",
                    maxLength: 150,
                  })}
                  autoComplete="address-level2"
                  placeholder="City or destination"
                />
                {error("city")}
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="form-grid">
              <p className="form-note full-field">
                All optional. Skip anything you’re not sure about.
              </p>
              <label htmlFor="guests">
                Roughly how many guests?
                <input
                  id="guests"
                  {...register("guests")}
                  type="number"
                  min="1"
                  max="100000"
                  inputMode="numeric"
                  placeholder="e.g. 150"
                />
              </label>
              <label htmlFor="budget">
                Budget for photos and film
                <select id="budget" {...register("budget")}>
                  {contact.budgets.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label htmlFor="events" className="full-field">
                Which events or days?
                <input
                  id="events"
                  {...register("events", { maxLength: 180 })}
                  placeholder="e.g. Mehendi and wedding, 2 days"
                />
              </label>
              <label htmlFor="story" className="full-field">
                Anything else we should know?
                <textarea
                  id="story"
                  {...register("story", { maxLength: 1500 })}
                  rows={4}
                  placeholder="The feeling you want, moments you can’t miss, questions."
                />
              </label>
            </div>
          )}
        </fieldset>

        <div className="form-nav">
          {step > 0 && (
            <button
              type="button"
              className="text-link form-back"
              onClick={() => go(step - 1)}
            >
              Back
            </button>
          )}
          <button type="submit" className="brand-button prepare-button">
            {last ? "Prepare my WhatsApp inquiry" : "Next"}
          </button>
        </div>
        {last && (
          <p className="form-note">
            You’ll see your message before anything is sent.
          </p>
        )}
      </form>
      <aside className="inquiry-aside">
        <div
          className="inquiry-preview"
          ref={preview}
          tabIndex={-1}
          aria-label="Your inquiry message"
        >
          <h2>
            Your day.
            <br />
            In your words.
          </h2>
          <p>
            We’ll turn your answers into a message for WhatsApp. Check it, then
            send it.
          </p>
          {prepared ? (
            <>
              <p className="message-ready" role="status">
                Your message is ready.
              </p>
              <pre className="message-preview">{message}</pre>
              <a
                className="brand-button whatsapp-action"
                href={whatsappInquiryUrl(contact.whatsappNumber, message)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open WhatsApp
              </a>
              <div className="message-actions">
                <button type="button" onClick={copy}>
                  Copy message
                </button>
                <a
                  href={`mailto:${contact.email}?subject=${encodeURIComponent("Wedding inquiry, " + details.name.trim())}&body=${encodeURIComponent(message)}`}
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
              <p>Your message will show up here.</p>
            </div>
          )}
          <div className="direct-contact">
            <span>Prefer a quick hello?</span>
            <a
              href={`https://wa.me/${contact.whatsappNumber.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {contact.whatsappNumber}
            </a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
        <noscript>
          <p className="form-note">
            The form needs JavaScript. You can still reach us on WhatsApp or
            email above.
          </p>
        </noscript>
      </aside>
    </div>
  );
}
