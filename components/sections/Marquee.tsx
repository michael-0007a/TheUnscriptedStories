import data from "@/content/site.json";
import { Icon } from "@/components/Icon";

/** One statement, no ticker, repeated content, or scrolling animation. */
export function Marquee() {
  return (
    <div className="brand-statement">
      <span aria-hidden="true">
        <Icon name="asterisk" />
      </span>
      <p>{data.marquee.text.trim()}</p>
      <span aria-hidden="true">
        <Icon name="asterisk" />
      </span>
    </div>
  );
}
