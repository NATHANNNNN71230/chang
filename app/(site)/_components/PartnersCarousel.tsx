"use client";

import LogoLoop from "@/components/animations/LogoLoop";

/**
 * PartnersCarousel displays partner logos in a circular loop animation.
 * The logos rotate gently around a circle, creating a premium feel
 * reminiscent of the ReactBits "Logo Loop" demo.  Logos should be
 * provided via the partners array with `src` and `alt` fields.
 */
export default function PartnersCarousel() {
  // Partner logos to display.  Only SVG/PNG files are used for consistency.
  const partners = [
    { src: "/partners/dior.svg", alt: "Dior" },
    { src: "/partners/chanel.svg", alt: "Chanel" },
    { src: "/partners/louis_vuitton.svg", alt: "Louis Vuitton" },
    { src: "/partners/givenchy.svg", alt: "Givenchy" },
    { src: "/partners/lancome.svg", alt: "Lancôme" },
    { src: "/partners/loreal.svg", alt: "L'Oréal" },
    { src: "/partners/ysl.svg", alt: "Yves Saint Laurent" },
    { src: "/partners/rituals.png", alt: "Rituals" },
    { src: "/partners/guerlain.svg", alt: "Guerlain" },
    { src: "/partners/celine.svg", alt: "Celine" },
    { src: "/partners/armani.svg", alt: "Armani" },
  ];
  return (
    <section className="py-20 bg-white/[0.02] relative overflow-hidden">
      <div className="container mx-auto text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-playfair font-bold text-white mb-8">
          <span className="italic text-brand-400 text-4xl md:text-5xl">Ils</span>
          &nbsp;<span className="italic">nous font confiance</span>
        </h2>
        {/* Logo loop animation */}
        <LogoLoop logos={partners} radius={140} duration={36} />
      </div>
    </section>
  );
}