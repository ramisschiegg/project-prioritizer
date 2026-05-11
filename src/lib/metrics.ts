import { Metric, MetricWeight, Project } from "@/types";

export const METRICS: Metric[] = [
  {
    key: "strategicAlignment",
    label: "Strategic Alignment",
    description: "How well does the project align with organizational strategy and OKRs?",
    higherIsBetter: true,
    icon: "🎯",
  },
  {
    key: "roi",
    label: "ROI / Business Value",
    description: "Expected return on investment and measurable business impact.",
    higherIsBetter: true,
    icon: "💰",
  },
  {
    key: "urgency",
    label: "Urgency / Time Sensitivity",
    description: "How time-critical is this project? Are there hard deadlines or market windows?",
    higherIsBetter: true,
    icon: "⏱️",
  },
  {
    key: "effort",
    label: "Effort / Complexity",
    description: "Estimated implementation effort. Higher score = more effort required (lower priority).",
    higherIsBetter: false,
    icon: "⚙️",
  },
  {
    key: "risk",
    label: "Risk Level",
    description: "Overall project risk (technical, market, execution). Higher score = higher risk.",
    higherIsBetter: false,
    icon: "⚠️",
  },
  {
    key: "stakeholderImpact",
    label: "Stakeholder Impact",
    description: "Number and importance of stakeholders positively affected by this project.",
    higherIsBetter: true,
    icon: "👥",
  },
  {
    key: "resourceAvailability",
    label: "Resource Availability",
    description: "Are the required skills, budget, and capacity available to execute this project?",
    higherIsBetter: true,
    icon: "🏗️",
  },
  {
    key: "innovationPotential",
    label: "Innovation Potential",
    description: "Does this project introduce new capabilities, competitive advantages, or market differentiation?",
    higherIsBetter: true,
    icon: "🚀",
  },
];

export const DEFAULT_WEIGHTS: MetricWeight = {
  strategicAlignment: 80,
  roi: 75,
  urgency: 60,
  effort: 50,
  risk: 50,
  stakeholderImpact: 55,
  resourceAvailability: 45,
  innovationPotential: 40,
};

export function computeScore(project: Project, weights: MetricWeight): number {
  let weightedSum = 0;
  let totalWeight = 0;

  for (const metric of METRICS) {
    const weight = weights[metric.key] ?? 50;
    if (weight === 0) continue;

    const rawScore = project.scores[metric.key] ?? 5;
    // Invert score for metrics where higher is worse
    const normalizedScore = metric.higherIsBetter ? rawScore : 11 - rawScore;

    weightedSum += normalizedScore * weight;
    totalWeight += weight;
  }

  if (totalWeight === 0) return 0;
  // Scale to 0-100
  return Math.round((weightedSum / totalWeight / 10) * 100 * 10) / 10;
}

export const PROJECT_COLORS = [
  "#6366f1", // indigo
  "#0ea5e9", // sky
  "#10b981", // emerald
  "#f59e0b", // amber
  "#ef4444", // red
  "#8b5cf6", // violet
  "#ec4899", // pink
  "#14b8a6", // teal
  "#f97316", // orange
  "#84cc16", // lime
];
