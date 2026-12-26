type LoopieVariant = "curious" | "happy" | "worried" | "neutral";

export function Loopie({
  variant = "neutral",
  size = 130,
  animate = true,
  showSparkles = false,
  className,
}: {
  variant?: LoopieVariant;
  size?: number;
  animate?: boolean;
  showSparkles?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`${animate ? "loopie-float" : ""} ${className ?? ""}`}
      style={{ width: size, margin: "0 auto" }}
    >
      <svg viewBox="0 0 110 100">
        {showSparkles && (
          <>
            <text className="loopie-sparkle" x="10" y="25" fontSize="14" fill="#E0A63C">✦</text>
            <text className="loopie-sparkle" x="95" y="20" fontSize="10" fill="#8FA888">✦</text>
            <text className="loopie-sparkle" x="95" y="85" fontSize="12" fill="#D97757">✦</text>
          </>
        )}

        {/* Painted parts, drawn in art/index.html. Curious shares the neutral face. */}
        <image href={`/loopie/${variant === "curious" ? "neutral" : variant}.webp`} width="110" height="100" />

        {variant === "curious" && (
          <text x="66" y="20" fontFamily="Nunito" fontSize="16" fontWeight="800" fill="#D97757" opacity="0.7">
            ?
          </text>
        )}

        <image className="loopie-tail" href="/loopie/tail.webp" width="110" height="100" />
      </svg>
    </div>
  );
}
