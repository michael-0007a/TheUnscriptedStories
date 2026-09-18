import { useId } from "react";
import art from "@/content/logo-art.json";

/** Original path lettering, with no image or font dependency. */
export function BrandLogo({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      role="img"
      aria-label="The Unscripted Stories logo"
      className={`brand-logo ${className}`}
      viewBox="15 20 440 210"
      dangerouslySetInnerHTML={{
        __html: art.body.replaceAll("MARK-", `${id}-`),
      }}
    />
  );
}

