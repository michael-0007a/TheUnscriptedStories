import { useId } from "react";
import art from "@/content/growing-vine.json";
export function GrowingVine({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className={`botanical-art growing-vine ${className}`}
      viewBox="0 0 440 740"
      fill="none"
      aria-hidden="true"
      dangerouslySetInnerHTML={{
        __html: art.body.replaceAll("VINE-", `${id}-`),
      }}
    />
  );
}
