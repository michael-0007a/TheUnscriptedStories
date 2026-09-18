export type Inquiry = {
  name: string;
  partner: string;
  email: string;
  phone: string;
  eventType: string;
  service: string;
  date: string;
  endDate: string;
  flexible: boolean;
  city: string;
  venue: string;
  guests: string;
  events: string;
  budget: string;
  referral: string;
  story: string;
};

export function buildInquiryMessage(details: Inquiry, greeting: string) {
  const value = (text: string) => text.trim();
  const lines = [
    greeting,
    "",
    "*Our details*",
    `Name: ${value(details.name)}`,
    details.partner && `Partner: ${value(details.partner)}`,
    `Email: ${value(details.email)}`,
    `Phone: ${value(details.phone)}`,
    "",
    "*Our celebration*",
    `Occasion: ${details.eventType}`,
    `Coverage: ${details.service}`,
    `Date: ${details.flexible ? "Dates are flexible / not decided yet" : details.date}${!details.flexible && details.endDate ? ` to ${details.endDate}` : ""}`,
    `City / destination: ${value(details.city)}`,
    details.venue && `Venue: ${value(details.venue)}`,
    details.guests && `Estimated guests: ${details.guests}`,
    details.events && `Events / days: ${value(details.events)}`,
    details.budget && `Budget: ${details.budget}`,
    details.referral && `Found you through: ${value(details.referral)}`,
    "",
    "*A little about us*",
    value(details.story) || "We would love to talk through our plans with you.",
    "",
    "Could you share your availability and the next steps? Thank you!",
  ];
  return lines.join("\n").replace(/\n{3,}/g, "\n\n");
}

export function whatsappInquiryUrl(number: string, message: string) {
  const phone = number.replace(/\D/g, "");
  if (!/^[1-9]\d{6,14}$/.test(phone))
    throw new Error(
      "Set a valid international WhatsApp number in content/contact.json.",
    );
  return `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;
}
