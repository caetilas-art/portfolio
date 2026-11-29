// Ponte entre componentes: as pílulas do Hero mandam o Portfólio filtrar.
import type { CategoryId } from "./projects";

export const FILTER_EVENT = "satigrafia:filter";

export function goToCategory(id: CategoryId) {
  window.dispatchEvent(new CustomEvent<CategoryId>(FILTER_EVENT, { detail: id }));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document
    .getElementById("trabalhos")
    ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}
