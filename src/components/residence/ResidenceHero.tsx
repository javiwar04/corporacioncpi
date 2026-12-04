"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { remoteImageProps } from "@/lib/hotelImage";
import { Lightbox } from "@/components/projects/Gallery";

// Portada de fotos de la ficha de una casa.
// Celular: carrusel a todo lo ancho que se desliza con el dedo, con contador.
// PC: mosaico (una grande + cuatro chicas) y botón para ver todas.
export function ResidenceHero({
  images,
  title,
  badge,
}: {
  images: string[];
  title: string;
  badge?: React.ReactNode;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const [current, setCurrent] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  if (!images.length) return null;

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    setCurrent(Math.round(el.scrollLeft / el.clientWidth));
  };
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: el.clientWidth * Math.max(0, Math.min(images.length - 1, current + dir)), behavior: "smooth" });
  };

  return (
    <>
      {/* Celular / tablet */}
      <div className="relative -mx-5 sm:mx-0 md:hidden">
        <div
          ref={track}
          onScroll={onScroll}
          className="flex aspect-[4/3] snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] sm:rounded-xl2 [&::-webkit-scrollbar]:hidden"
        >
          {images.map((src, i) => (
            <button
              key={src + i}
              onClick={() => setOpen(i)}
              className="relative h-full w-full shrink-0 snap-center bg-navy/5"
              aria-label={`Ampliar foto ${i + 1} de ${images.length}`}
            >
              <Image {...remoteImageProps(src)} src={src} alt={`${title} — foto ${i + 1}`} fill priority={i === 0} sizes="100vw" className="object-cover" />
            </button>
          ))}
        </div>
        {badge && <div className="pointer-events-none absolute left-4 top-4">{badge}</div>}
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-navy/75 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {current + 1} / {images.length}
        </span>
        {images.length > 1 && (
          <>
            <button onClick={() => go(-1)} className="absolute left-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-navy shadow-card" aria-label="Foto anterior">
              <Icon name="chevron-right" size={18} className="rotate-180" />
            </button>
            <button onClick={() => go(1)} className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-navy shadow-card" aria-label="Foto siguiente">
              <Icon name="chevron-right" size={18} />
            </button>
          </>
        )}
      </div>

      {/* PC: mosaico */}
      <div className="relative hidden h-[460px] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-xl2 md:grid lg:h-[520px]">
        {images.slice(0, 5).map((src, i) => (
          <button
            key={src + i}
            onClick={() => setOpen(i)}
            className={`group relative overflow-hidden bg-navy/5 ${i === 0 ? "col-span-2 row-span-2" : ""}`}
            aria-label={`Ampliar foto ${i + 1}`}
          >
            <Image
              {...remoteImageProps(src)}
              src={src}
              alt={`${title} — foto ${i + 1}`}
              fill
              priority={i === 0}
              sizes={i === 0 ? "50vw" : "25vw"}
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </button>
        ))}
        {badge && <div className="pointer-events-none absolute left-4 top-4">{badge}</div>}
        <button
          onClick={() => setOpen(0)}
          className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-navy shadow-float hover:bg-cream"
        >
          <Icon name="grid" size={16} /> Ver las {images.length} fotos
        </button>
      </div>

      <Lightbox images={images} title={title} index={open} onChange={setOpen} />
    </>
  );
}
