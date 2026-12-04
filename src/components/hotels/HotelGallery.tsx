"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import type { HotelPhoto } from "@/data/hotels";
import { Lightbox } from "@/components/projects/Gallery";
import { remoteImageProps } from "@/lib/hotelImage";
import { Icon } from "@/components/ui/Icon";

const PAGE = 12;

// Galería por categorías (Habitaciones, Piscina, Exteriores…), como en hotelesdepeten.com.
// Hasta laptop: selector a todo lo ancho. Pantalla grande: control segmentado parejo. Muestra 12 y "ver más".
export function HotelGallery({ photos, title }: { photos: HotelPhoto[]; title: string }) {
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    photos.forEach((p) => p.category && counts.set(p.category, (counts.get(p.category) ?? 0) + 1));
    return Array.from(counts, ([name, count]) => ({ name, count }));
  }, [photos]);

  const [cat, setCat] = useState<string>("Todas");
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  const list = cat === "Todas" ? photos : photos.filter((p) => p.category === cat);
  const images = list.map((p) => p.src);
  const shown = expanded ? list : list.slice(0, PAGE);
  const options = [{ name: "Todas", count: photos.length }, ...categories];

  const pick = (c: string) => {
    setCat(c);
    setExpanded(false);
  };

  return (
    <div>
      {categories.length > 1 && (
        <>
          <label className="relative block xl:hidden">
            <span className="sr-only">Categoría de fotos</span>
            <select
              value={cat}
              onChange={(e) => pick(e.target.value)}
              className="w-full appearance-none rounded-xl border border-navy/12 bg-white px-4 py-3 pr-10 text-sm font-semibold text-navy"
            >
              {options.map((o) => (
                <option key={o.name} value={o.name}>
                  {o.name} ({o.count})
                </option>
              ))}
            </select>
            <Icon name="chevron-down" size={18} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-navy/50" />
          </label>
          <div className="hidden rounded-xl border border-navy/10 bg-white p-1 xl:flex">
            {options.map((o) => (
              <button
                key={o.name}
                onClick={() => pick(o.name)}
                className={clsx(
                  "flex-1 whitespace-nowrap rounded-lg px-1.5 py-2.5 text-center text-[0.72rem] font-semibold transition-colors",
                  cat === o.name ? "bg-navy text-white" : "text-navy/60 hover:bg-cream hover:text-navy"
                )}
              >
                {o.name}
                <span className={clsx("ml-1 font-normal", cat === o.name ? "text-white/60" : "text-navy/40")}>{o.count}</span>
              </button>
            ))}
          </div>
        </>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-4">
        {shown.map((p, i) => (
          <button
            key={p.src}
            onClick={() => setOpen(i)}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-navy/5"
            aria-label={`Ampliar foto ${i + 1} de ${title}`}
          >
            <Image
              {...remoteImageProps(p.src)}
              src={p.src}
              alt={`${title} — ${p.category ?? "foto"} ${i + 1}`}
              fill
              sizes="(max-width:768px) 50vw, (max-width:1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {list.length > PAGE && (
        <button onClick={() => setExpanded((v) => !v)} className="btn-ghost mt-4 w-full justify-center">
          {expanded ? "Ver menos" : `Ver las ${list.length} fotos`}
          <Icon name="chevron-down" size={16} className={clsx("transition-transform", expanded && "rotate-180")} />
        </button>
      )}

      <Lightbox images={images} title={title} index={open} onChange={setOpen} />
    </div>
  );
}
