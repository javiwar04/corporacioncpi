import { site } from "@/data/site";
import type { Project, PropertyUnit } from "@/data/types";

// Genera enlaces de WhatsApp con mensaje precompuesto. El mensaje NO incluye precio.

export function whatsappLink(message: string): string {
  const num = site.whatsappNumber;
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

export function unitWhatsappMessage(project: Project, unit: PropertyUnit): string {
  if (unit.whatsappMessage) return unit.whatsappMessage;
  const noun = project.category === "industrial" ? "la bodega" : "la residencia";
  const label = unit.model ?? unit.code;
  // «la residencia Casa Fuego» en vez de «la residencia Casa Fuego del proyecto Casa Fuego».
  return label === project.name
    ? `Hola, deseo recibir información sobre ${noun} ${label}.`
    : `Hola, deseo recibir información sobre ${noun} ${label} del proyecto ${project.name}.`;
}

export function unitWhatsappLink(project: Project, unit: PropertyUnit): string {
  return whatsappLink(unitWhatsappMessage(project, unit));
}

export function projectWhatsappLink(project: Project): string {
  return whatsappLink(
    `Hola, deseo recibir información sobre el proyecto ${project.name}.`
  );
}

export function generalWhatsappLink(): string {
  return whatsappLink(
    "Hola, me gustaría recibir información sobre los proyectos de Corporación CPI."
  );
}
