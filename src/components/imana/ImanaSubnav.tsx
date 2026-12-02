"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";

// Barra de secciones de IMANA: queda fija bajo el navbar (h-16), con la marca a
// la izquierda, pestañas subrayadas y el botón de solicitud siempre a la vista.
export function ImanaSubnav({
  items,
  ctaHref,
  logo,
}: {
  items: { id: string; label: string }[];
  ctaHref: string;
  logo?: string;
}) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => !!el);
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-140px 0px -55% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
    // Antes de la primera sección (hero / fotos) no se marca ninguna.
    const onScroll = () => {
      const first = sections[0];
      if (first && first.getBoundingClientRect().top > 160) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  return (
    <>
      {/* Celular: barra fija abajo para pedir la bodega desde cualquier punto */}
      <div
        data-lead-bar
        className="fixed inset-x-0 bottom-0 z-[55] flex gap-2 border-t border-navy/10 bg-white/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md lg:hidden"
      >
        <a href="#bodegas" className="flex-1 rounded-lg px-4 py-3 text-center text-sm font-semibold text-navy ring-1 ring-navy/15">
          Ver precios
        </a>
        <a
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-[1.4] items-center justify-center gap-2 rounded-lg bg-navy px-4 py-3 text-sm font-semibold text-white"
        >
          <Icon name="whatsapp" size={17} className="text-[#25D366]" /> Solicitar información
        </a>
      </div>

      <div className="sticky top-16 z-50 border-b border-navy/10 bg-white/95 shadow-[0_6px_20px_-12px_rgba(8,5,62,0.25)] backdrop-blur-md">
        <div className="container-cpi flex h-14 items-center gap-6">
          <a href="#top" className="hidden shrink-0 items-center gap-2.5 md:flex" aria-label="IMANA, volver arriba">
            {logo && <Image src={logo} alt="" width={28} height={28} className="h-7 w-7 rounded-md object-cover" />}
            <span className="font-serif text-lg font-semibold tracking-wide text-navy">IMANA</span>
          </a>
          <span className="hidden h-6 w-px bg-navy/12 md:block" aria-hidden />

          <nav aria-label="Secciones de IMANA" className="-mb-px flex h-full flex-1 gap-6 overflow-x-auto [scrollbar-width:none]">
            {items.map((i) => (
              <a
                key={i.id}
                href={`#${i.id}`}
                aria-current={active === i.id ? "true" : undefined}
                className={clsx(
                  "flex h-full shrink-0 items-center border-b-2 text-[0.8rem] font-semibold uppercase tracking-[0.08em] transition-colors",
                  active === i.id
                    ? "border-gold text-navy"
                    : "border-transparent text-navy/50 hover:text-navy"
                )}
              >
                {i.label}
              </a>
            ))}
          </nav>

          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-2 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy/90 sm:inline-flex"
          >
            <Icon name="whatsapp" size={16} className="text-[#25D366]" /> Solicitar información
          </a>
        </div>
      </div>
    </>
  );
}
