import { Project, MetricWeight } from "@/types";
import { DEFAULT_WEIGHTS } from "./metrics";

const PROJECTS_KEY = "pp_projects";
const WEIGHTS_KEY = "pp_weights";

export function loadProjects(): Project[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(PROJECTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveProjects(projects: Project[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
}

export function loadWeights(): MetricWeight {
  if (typeof window === "undefined") return DEFAULT_WEIGHTS;
  try {
    const raw = localStorage.getItem(WEIGHTS_KEY);
    return raw ? { ...DEFAULT_WEIGHTS, ...JSON.parse(raw) } : DEFAULT_WEIGHTS;
  } catch {
    return DEFAULT_WEIGHTS;
  }
}

export function saveWeights(weights: MetricWeight): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(WEIGHTS_KEY, JSON.stringify(weights));
}
