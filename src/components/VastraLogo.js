import Link from "next/link";
import Image from "next/image";

/**
 * Rainbow Art & Craft Brand Logo Component
 * Renders the official Rainbow Art & Craft emblem logo
 */
export function RainbowLogo({
  variant = "dark", // "dark" (for light navbar background) | "light" (for dark backgrounds)
  size = "default", // "compact", "default", "large"
  showTagline = true,
  className = ""
}) {
  const isLight = variant === "light";
  
  // Significantly increased height for a prominent, eye-catching logo
  const heightClass = size === "compact" 
    ? "h-11 sm:h-13" 
    : size === "large" 
      ? "h-18 sm:h-22 md:h-24" 
      : "h-14 sm:h-16 md:h-20";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 group select-none ${className}`}
      aria-label="Rainbow Art & Craft - Home"
    >
      <div className={`relative ${heightClass} w-auto flex items-center`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://ik.imagekit.io/rainbowartz/Rainbow/rainbowLogo.png"
          alt="Rainbow Art & Craft"
          className={`${heightClass} w-auto object-contain transition-transform duration-300 group-hover:scale-105 ${
            isLight ? "brightness-105" : ""
          }`}
          loading="eager"
        />
      </div>
    </Link>
  );
}

// Backwards compatibility aliases
export const MahaSellLogo = RainbowLogo;
export const MahaSellEmblem = RainbowLogo;
export const SuratbazarLogo = RainbowLogo;
export const SuratbazarEmblem = RainbowLogo;
export const VastraLogo = RainbowLogo;
export const VastraEmblem = RainbowLogo;

export default RainbowLogo;
