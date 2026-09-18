/** Original standalone vectors; reusable in any section without raster textures. */
export function BotanicalArt({
  variant = "spray",
  className = "",
}: {
  variant?: "spray" | "border" | "bloom";
  className?: string;
}) {
  return (
    <img
      className={`botanical-art ${className}`}
      src={`/brand/botanical-${variant}.svg`}
      alt=""
      aria-hidden="true"
      width={variant === "spray" ? 440 : variant === "border" ? 1200 : 200}
      height={variant === "spray" ? 740 : 200}
      decoding="async"
    />
  );
}
