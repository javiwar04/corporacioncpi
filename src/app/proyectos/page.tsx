import type { Metadata } from "next";
import { Suspense } from "react";
import { projects } from "@/data";
import { executedProjects, proximosProjects, proximosCount } from "@/data/executed";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";

export const metadata: Metadata = {
  title: "Residenciales",
  description:
    "Residenciales de Corporación CPI en Antigua Guatemala y Ciudad de Guatemala: disponibles, próximos y obra ejecutada, en un mapa interactivo.",
};

// IMANA (industrial) tiene su propia página; aquí solo residenciales.
const residenciales = projects.filter((p) => p.category !== "industrial");

export default function ProyectosPage() {
  return (
    <div className="bg-cream">
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/10 blur-3xl" aria-hidden />
        <div className="container-cpi relative grid gap-10 py-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:py-16">
          <div>
            <span className="kicker text-gold-soft">Portafolio</span>
            <h1 className="mt-4 font-serif text-4xl font-normal leading-tight sm:text-5xl">
              Nuestros <span className="italic text-gold">residenciales</span>
            </h1>
            <p className="mt-4 max-w-2xl leading-relaxed text-white/70">
              Casas en Antigua Guatemala y Ciudad de Guatemala. Ubíquelas en el mapa, revise
              disponibilidad y conozca también las residencias que ya entregamos.
            </p>
          </div>

          <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl2 bg-white/10 ring-1 ring-white/10">
            {[
              { value: residenciales.length, label: "Disponibles" },
              { value: proximosCount, label: "Próximos" },
              { value: executedProjects.length, label: "Ejecutados" },
            ].map((s) => (
              <div key={s.label} className="bg-navy px-5 py-4 text-center sm:px-8">
                <dd className="font-serif text-3xl font-medium text-gold">{s.value}</dd>
                <dt className="mt-1 text-[0.68rem] uppercase tracking-[0.16em] text-white/55">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="container-cpi py-10">
        <Suspense
          fallback={
            <div className="skeleton grid h-[420px] w-full place-items-center rounded-xl2">
              <span className="text-sm font-medium text-navy/40">Cargando proyectos…</span>
            </div>
          }
        >
          <ProjectsExplorer projects={residenciales} executed={executedProjects} proximos={proximosProjects} />
        </Suspense>
      </section>
    </div>
  );
}
