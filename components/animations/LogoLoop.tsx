"use client";
import Image from "next/image";

/**
 * LogoLoop arranges a set of logos around a circle and animates the
 * entire ring to spin slowly.  This effect draws inspiration from
 * ReactBits’ Logo Loop demo but is implemented here in a lightweight
 * fashion using Tailwind’s arbitrary duration syntax.  Logos should
 * be square or similar aspect ratios for the best appearance.
 */
export default function LogoLoop({
  logos,
  radius = 140,
  duration = 40,
}: {
  logos: { src: string; alt: string }[];
  /** radius of the circle in pixels */
  radius?: number;
  /** rotation duration in seconds */
  duration?: number;
}) {
  // Tailwind's animate-spin uses a 1s default duration.  We'll override the
  // duration via inline style.  Avoiding dynamic classes ensures Tailwind
  // compiles correctly.  A linear timing makes the rotation smooth.
  const spinStyle: React.CSSProperties = {
    animationDuration: `${duration}s`,
    animationTimingFunction: "linear",
  };

  return (
    <div
      className="relative mx-auto"
      style={{ width: radius * 2, height: radius * 2 }}
    >
      <div className="absolute inset-0 animate-spin" style={spinStyle}>
        {logos.map((logo, idx) => {
          const angle = (360 / logos.length) * idx;
          // Position each logo on the circle: rotate then translate by the radius,
          // then counter‑rotate so the logo stays upright.
          const transform = `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`;
          return (
            <div
              key={idx}
              className="absolute left-1/2 top-1/2 flex items-center justify-center"
              style={{ transform }}
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={56}
                height={56}
                className="h-10 w-10 object-contain grayscale opacity-80 hover:opacity-100 transition-opacity"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}