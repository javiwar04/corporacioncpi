"use client";

import { useState } from "react";
import clsx from "clsx";
import { Gallery } from "@/components/projects/Gallery";

// Una sola galería con dos pestañas: lo que ya existe (fotos reales) y lo
// que se proyecta (renders). Abre en «Fotos reales» porque es lo que da confianza.
export function ImanaGallery({ photos, renders }: { photos: string[]; renders: string[] }) {
  const tabs = [
    { key: "fotos", label: "Fotos reales", images: photos, note: "Fotografías del complejo: naves construidas y en operación, y áreas en ejecución (noviembre 2026)." },
    { key: "renders", label: "Renders", images: renders, note: "Imágenes ilustrativas del proyecto terminado." },
  ].filter((t) => t.images.length > 0);
  const [tab, setTab] = useState(tabs[0]?.key);
  const current = tabs.find((t) => t.key === tab) ?? tabs[0];
  if (!current) return null;

  return (
    <div>
      <div role="tablist" aria-label="Tipo de imágenes" className="inline-flex rounded-full border border-navy/10 bg-white p-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={t.key === current.key}
            onClick={() => setTab(t.key)}
            className={clsx(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              t.key === current.key ? "bg-navy text-white" : "text-navy/60 hover:text-navy"
            )}
          >
            {t.label} <span className="opacity-60">· {t.images.length}</span>
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-navy/55">{current.note}</p>
      <div className="mt-6">
        <Gallery key={current.key} images={current.images} title={`IMANA — ${current.label}`} />
      </div>
    </div>
  );
}
