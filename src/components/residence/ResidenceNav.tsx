"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { Icon, type IconName } from "@/components/ui/Icon";

// Barra de secciones de la ficha: fija bajo el navbar, marca la sección visible.
// Celular: pestañas del mismo ancho a todo lo ancho. PC: nombre + pestañas + botón de solicitud.
export function ResidenceNav({
  items,
  name,
  ctaHref,
  ctaLabel = "Solicitar información",
  ctaIcon = "whatsapp",
}: {
  items: { id: string; label: string }[];
  name: string;
  ctaHref: string;
  ctaLabel?: string;
  ctaIcon?: IconName;
}) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-130px 0px -55% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
    const onScroll = () => {
      const first = sections[0];
      if (first && first.getBoundingClientRect().top > 150) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  return (
    <div className="sticky top-16 z-40 border-y border-navy/8 bg-white/95 backdrop-blur-md">
      <div className="container-cpi flex items-center gap-6">
        <a href="#top" className="hidden shrink-0 font-serif text-lg text-navy lg:block">{name}</a>
        <nav
          aria-label="Secciones de la ficha"
          className="flex flex-1 justify-between lg:flex-none lg:justify-start lg:gap-1"
        >
          {items.map((i) => (
            <a
              key={i.id}
              href={`#${i.id}`}
              className={clsx(
                "whitespace-nowrap border-b-2 px-0.5 py-3.5 text-center text-[0.78rem] font-semibold transition-colors sm:text-xs sm:uppercase sm:tracking-wide lg:px-4",
                active === i.id ? "border-gold text-navy" : "border-transparent text-navy/50 hover:text-navy"
              )}
            >
              {i.label}
            </a>
          ))}
        </nav>
        <a href={ctaHref} target="_blank" rel="noopener noreferrer" className="ml-auto hidden shrink-0 items-center gap-2 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy/90 lg:inline-flex">
          <Icon name={ctaIcon} size={16} /> {ctaLabel}
        </a>
      </div>
    </div>
  );
}
