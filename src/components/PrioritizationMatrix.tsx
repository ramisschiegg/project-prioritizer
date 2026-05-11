"use client";

import { Project, MetricWeight } from "@/types";
import { computeScore } from "@/lib/metrics";

interface Props {
  projects: Project[];
  weights: MetricWeight;
}

export function PrioritizationMatrix({ projects, weights }: Props) {
  if (projects.length === 0) return null;

  const scored = projects.map((p) => ({
    project: p,
    score: computeScore(p, weights),
    roi: p.scores["roi"] ?? 5,
    effort: p.scores["effort"] ?? 5,
  }));

  const W = 600;
  const H = 320;
  const PAD = 48;

  return (
    <div className="bg-card border rounded-xl p-6">
      <div className="mb-3">
        <h2 className="text-lg font-semibold">Prioritization Matrix</h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          Bubble size = priority score · X-axis = Effort · Y-axis = ROI / Business Value · Hover for details
        </p>
      </div>
      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ maxHeight: 360 }}>
          {/* Quadrant backgrounds */}
          <rect x={PAD} y={PAD} width={(W - PAD * 2) / 2} height={(H - PAD * 2) / 2} fill="#dcfce7" opacity={0.6} />
          <rect x={(W - PAD * 2) / 2 + PAD} y={PAD} width={(W - PAD * 2) / 2} height={(H - PAD * 2) / 2} fill="#fef9c3" opacity={0.6} />
          <rect x={PAD} y={(H - PAD * 2) / 2 + PAD} width={(W - PAD * 2) / 2} height={(H - PAD * 2) / 2} fill="#dbeafe" opacity={0.6} />
          <rect x={(W - PAD * 2) / 2 + PAD} y={(H - PAD * 2) / 2 + PAD} width={(W - PAD * 2) / 2} height={(H - PAD * 2) / 2} fill="#fee2e2" opacity={0.6} />

          {/* Quadrant labels */}
          <text x={PAD + 8} y={PAD + 16} fontSize={9} fill="#16a34a" fontWeight="600">High Value, Low Effort</text>
          <text x={(W - PAD * 2) / 2 + PAD + 8} y={PAD + 16} fontSize={9} fill="#ca8a04" fontWeight="600">High Value, High Effort</text>
          <text x={PAD + 8} y={(H - PAD * 2) / 2 + PAD + 16} fontSize={9} fill="#2563eb" fontWeight="600">Low Value, Low Effort</text>
          <text x={(W - PAD * 2) / 2 + PAD + 8} y={(H - PAD * 2) / 2 + PAD + 16} fontSize={9} fill="#dc2626" fontWeight="600">Low Value, High Effort</text>

          {/* Axes */}
          <line x1={PAD} y1={H - PAD} x2={W - PAD} y2={H - PAD} stroke="#cbd5e1" strokeWidth={1} />
          <line x1={PAD} y1={PAD} x2={PAD} y2={H - PAD} stroke="#cbd5e1" strokeWidth={1} />

          {/* Axis labels */}
          <text x={W / 2} y={H - 8} fontSize={10} textAnchor="middle" fill="#64748b">
            Effort →
          </text>
          <text x={12} y={H / 2} fontSize={10} textAnchor="middle" fill="#64748b" transform={`rotate(-90, 12, ${H / 2})`}>
            ROI ↑
          </text>

          {/* Bubbles — use SVG <title> for native browser tooltips */}
          {scored.map(({ project, score, roi, effort }) => {
            const cx = PAD + ((effort - 1) / 9) * (W - PAD * 2);
            const cy = H - PAD - ((roi - 1) / 9) * (H - PAD * 2);
            const r = 10 + (score / 100) * 18;

            return (
              <g key={project.id} style={{ cursor: "default" }}>
                <title>{`${project.name}\nPriority Score: ${score}\nROI: ${roi}/10 · Effort: ${effort}/10`}</title>
                <circle cx={cx} cy={cy} r={r} fill={project.color} opacity={0.85} />
                <text
                  x={cx}
                  y={cy + 4}
                  fontSize={8}
                  textAnchor="middle"
                  fill="white"
                  fontWeight="700"
                  style={{ pointerEvents: "none", userSelect: "none" }}
                >
                  {project.name.length > 10 ? project.name.slice(0, 9) + "…" : project.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
