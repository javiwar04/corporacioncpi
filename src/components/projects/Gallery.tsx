"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { remoteImageProps } from "@/lib/hotelImage";

// Visor a pantalla completa (flechas, teclado y contador). Lo usan la galería y la portada de la ficha.
export function Lightbox({
  images,
  title,
  index,
  onChange,
}: {
  images: string[];
  title: string;
  index: number | null;
  onChange: (i: number | null) => void;
}) {
  const n = images.length;
  const prev = () => onChange(index == null ? index : (index - 1 + n) % n);
  const next = () => onChange(index == null ? index : (index + 1) % n);

  useEffect(() => {
    if (index == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") onChange((index + 1) % n);
      if (e.key === "ArrowLeft") onChange((index - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, n, onChange]);

  if (index == null) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-navy/90 p-4 animate-fade-in" onClick={() => onChange(null)} role="dialog" aria-modal="true" aria-label="Galería ampliada">
      <button className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={() => onChange(null)} aria-label="Cerrar">
        <Icon name="close" size={24} />
      </button>
      <button
        className="absolute left-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
        onClick={(e) => { e.stopPropagation(); prev(); }}
        aria-label="Anterior"
      >
        <Icon name="chevron-right" size={24} className="rotate-180" />
      </button>
      <div className="relative h-[80vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <Image {...remoteImageProps(images[index])} src={images[index]} alt={`${title} — imagen ${index + 1}`} fill sizes="100vw" className="object-contain" />
      </div>
      <button
        className="absolute right-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
        onClick={(e) => { e.stopPropagation(); next(); }}
        aria-label="Siguiente"
      >
        <Icon name="chevron-right" size={24} />
      </button>
      <span className="absolute bottom-5 rounded-full bg-white/10 px-3 py-1 text-sm text-white">{index + 1} / {n}</span>
    </div>
  );
}

// Galería con lightbox y carga progresiva (skeleton + fade).
export function Gallery({ images, title }: { images: string[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);

  if (!images.length) return null;

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {images.map((src, i) => (
          <button
            key={src + i}
            onClick={() => setOpen(i)}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-navy/5"
            aria-label={`Ampliar imagen ${i + 1} de ${title}`}
          >
            <Image {...remoteImageProps(src)} src={src} alt={`${title} — imagen ${i + 1}`} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
        ))}
      </div>
      <Lightbox images={images} title={title} index={open} onChange={setOpen} />
    </>
  );
}
