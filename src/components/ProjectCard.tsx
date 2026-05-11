"use client";

import { Project, MetricWeight } from "@/types";
import { METRICS, computeScore } from "@/lib/metrics";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface Props {
  project: Project;
  rank: number;
  weights: MetricWeight;
  onEdit: () => void;
  onDelete: () => void;
}

function scoreColor(score: number): string {
  if (score >= 75) return "#10b981";
  if (score >= 50) return "#6366f1";
  if (score >= 30) return "#f59e0b";
  return "#ef4444";
}

function rankBadgeClass(rank: number): string {
  if (rank === 1) return "bg-amber-400 text-amber-900";
  if (rank === 2) return "bg-slate-300 text-slate-700";
  if (rank === 3) return "bg-orange-300 text-orange-900";
  return "bg-muted text-muted-foreground";
}

export function ProjectCard({ project, rank, weights, onEdit, onDelete }: Props) {
  const score = computeScore(project, weights);
  const color = scoreColor(score);

  return (
    <div
      className="bg-card border rounded-xl p-5 space-y-4 hover:shadow-md transition-shadow relative overflow-hidden"
      style={{ borderLeftWidth: 4, borderLeftColor: project.color }}
    >
      {/* Rank badge */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold shrink-0 ${rankBadgeClass(rank)}`}
          >
            #{rank}
          </span>
          <div>
            <h3 className="font-semibold text-base leading-tight">{project.name}</h3>
            {project.owner && (
              <p className="text-xs text-muted-foreground mt-0.5">Owner: {project.owner}</p>
            )}
          </div>
        </div>

        {/* Priority score */}
        <div className="text-right shrink-0">
          <div className="text-2xl font-bold tabular-nums" style={{ color }}>
            {score}
          </div>
          <div className="text-[10px] text-muted-foreground uppercase tracking-wide">score</div>
        </div>
      </div>

      {/* Score bar */}
      <Progress value={score} className="h-1.5" style={{ "--progress-color": color } as React.CSSProperties} />

      {/* Description */}
      {project.description && (
        <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
      )}

      {/* Metric breakdown */}
      <div className="grid grid-cols-4 gap-2">
        {METRICS.map((metric) => {
          const raw = project.scores[metric.key] ?? 5;
          const activeWeight = (weights[metric.key] ?? 0) > 0;
          return (
            <Tooltip key={metric.key}>
              <TooltipTrigger
                className={`flex flex-col items-center p-1.5 rounded-lg border text-center cursor-default transition-opacity w-full ${
                  activeWeight ? "opacity-100" : "opacity-30"
                }`}
              >
                <span className="text-lg">{metric.icon}</span>
                <span className="text-xs font-semibold tabular-nums mt-0.5">{raw}</span>
                <span className="text-[9px] text-muted-foreground leading-tight mt-0.5 hidden sm:block">
                  /10
                </span>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-xs font-medium">{metric.label}</p>
                <p className="text-xs text-muted-foreground">Score: {raw}/10</p>
                <p className="text-xs text-muted-foreground">Weight: {weights[metric.key] ?? 0}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-1">
        <button
          onClick={onEdit}
          className="text-xs text-muted-foreground hover:text-foreground border rounded-md px-3 py-1 transition-colors hover:bg-muted"
        >
          Edit
        </button>
        <button
          onClick={onDelete}
          className="text-xs text-red-400 hover:text-red-600 border border-red-200 rounded-md px-3 py-1 transition-colors hover:bg-red-50"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
