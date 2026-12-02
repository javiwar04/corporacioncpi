"use client";

import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/types";
import { mapTileLayer } from "@/lib/mapTiles";

// Iconos de categoría como path SVG (para el marcador personalizado).
const CATEGORY_GLYPH: Record<Project["category"], string> = {
  residencial: "M4 21V9l8-6 8 6v12h-6v-6h-4v6z",
  comercial: "M4 9h16l-1 4H5zM5 13v7h14v-7M9 20v-4h6v4",
  industrial: "M3 21V10l5 3V10l5 3V6l8 4v11z",
  hotel: "M4 21V5h9a4 4 0 0 1 4 4v3h3v9M8 9h4",
};

export default function ProjectsMap({
  projects,
  activeSlug,
  focusKey,
  onSelect,
  className,
}: {
  projects: Project[];
  activeSlug?: string;
  /** Cambia en cada toque, para reabrir la ficha aunque sea la misma casa. */
  focusKey?: number;
  onSelect?: (slug: string) => void;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const markersRef = useRef<Record<string, any>>({});
  const clusterRef = useRef<any>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      await import("leaflet.markercluster");
      if (cancelled || !ref.current || mapRef.current) return;

      const pts = projects
        .filter((p) => p.coordinates)
        .map((p) => [p.coordinates!.latitude, p.coordinates!.longitude]) as [number, number][];

      const map = L.map(ref.current, {
        scrollWheelZoom: false,
        attributionControl: true,
      });
      mapRef.current = map;

      const { url, attribution } = mapTileLayer();
      L.tileLayer(url, { attribution, maxZoom: 19 }).addTo(map);

      const cluster = (L as any).markerClusterGroup({
        showCoverageOnHover: false,
        maxClusterRadius: 48,
        iconCreateFunction: (c: any) =>
          L.divIcon({
            html: `<div class="cpi-marker-cluster" style="width:42px;height:42px;font-size:15px">${c.getChildCount()}</div>`,
            className: "",
            iconSize: L.point(42, 42),
          }),
      });

      projects.forEach((p) => {
        if (!p.coordinates) return;
        const glyph = CATEGORY_GLYPH[p.category];
        const marker = L.marker([p.coordinates.latitude, p.coordinates.longitude], {
          icon: L.divIcon({
            className: "",
            iconSize: L.point(46, 56),
            iconAnchor: L.point(23, 54),
            popupAnchor: L.point(0, -50),
            html: `
              <div class="cpi-pin" style="position:relative;width:46px;height:56px;filter:drop-shadow(0 6px 10px rgba(8,5,62,.35))">
                <svg width="46" height="56" viewBox="0 0 46 56"><path d="M23 55C23 55 43 33 43 21A20 20 0 1 0 3 21C3 33 23 55 23 55Z" fill="#08053E" stroke="#C8A961" stroke-width="2.5"/></svg>
                <svg width="22" height="22" viewBox="0 0 24 24" style="position:absolute;top:9px;left:12px" fill="none" stroke="#C8A961" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${glyph}"/></svg>
              </div>`,
          }),
        });

        // La ficha NO es un popup de Leaflet: la dibuja ProjectsExplorer encima del mapa.
        // (Los popups se cerraban solos en el celular al reagrupar los pines tras el zoom.)
        marker.on("click", () => onSelect?.(p.slug));
        markersRef.current[p.slug] = marker;
        cluster.addLayer(marker);
      });

      map.addLayer(cluster);
      clusterRef.current = cluster;

      if (pts.length === 1) map.setView(pts[0], 13);
      else if (pts.length > 1) map.fitBounds(L.latLngBounds(pts).pad(0.25));
      else map.setView([15.5, -90.4], 7);

      // Activar zoom con rueda al hacer clic dentro del mapa
      map.on("click", () => map.scrollWheelZoom.enable());
      map.on("mouseout", () => map.scrollWheelZoom.disable());
    })();

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        markersRef.current = {};
        clusterRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projects]);

  // Sincronización: centrar el pin activo (la ficha la muestra el componente padre).
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    Object.entries(markersRef.current).forEach(([slug, m]) => {
      m.setZIndexOffset(slug === activeSlug ? 1000 : 0);
      m.getElement()?.classList.toggle("cpi-pin-active", slug === activeSlug);
    });
    if (!activeSlug) return;
    const marker = markersRef.current[activeSlug];
    if (!marker) return;
    const cluster = clusterRef.current;
    const center = () => {
      const z = Math.max(map.getZoom(), 14);
      // El pin queda en el tercio superior: abajo va la ficha.
      const pt = map.project(marker.getLatLng(), z).add([0, map.getSize().y * 0.18]);
      map.setView(map.unproject(pt, z), z, { animate: true });
    };
    if (cluster?.getVisibleParent && cluster.getVisibleParent(marker) !== marker) {
      cluster.zoomToShowLayer(marker, () => {
        marker.getElement()?.classList.add("cpi-pin-active");
      });
    } else {
      center();
    }
  }, [activeSlug, focusKey]);
  return (
    <div
      ref={ref}
      className={className}
      role="application"
      aria-label="Mapa de ubicación de los proyectos de Corporación CPI"
    />
  );
}
