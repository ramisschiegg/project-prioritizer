export type MetricKey =
  | "strategicAlignment"
  | "roi"
  | "urgency"
  | "effort"
  | "risk"
  | "stakeholderImpact"
  | "resourceAvailability"
  | "innovationPotential";

export interface Metric {
  key: MetricKey;
  label: string;
  description: string;
  higherIsBetter: boolean; // false = higher score = worse (e.g., effort, risk)
  icon: string;
}

export interface ProjectScore {
  [key: string]: number; // MetricKey → 1-10
}

export interface Project {
  id: string;
  name: string;
  description: string;
  owner: string;
  scores: ProjectScore;
  color: string;
  createdAt: number;
}

export interface MetricWeight {
  [key: string]: number; // MetricKey → 0-100 (slider value)
}
