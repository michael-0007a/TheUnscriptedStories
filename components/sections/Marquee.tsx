import data from "@/content/site.json";

/** One statement, no ticker, repeated content, or scrolling animation. */
export function Marquee() {
  return (
    <div className="brand-statement">
      <span aria-hidden="true">✳</span>
      <p>{data.marquee.text.trim()}</p>
      <span aria-hidden="true">✳</span>
    </div>
  );
}
