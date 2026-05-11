"use client";

import { METRICS } from "@/lib/metrics";
import { MetricWeight } from "@/types";
import { Slider } from "@/components/ui/slider";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";

interface Props {
  weights: MetricWeight;
  onChange: (key: string, value: number) => void;
  onReset: () => void;
}

export function MetricWeightPanel({ weights, onChange, onReset }: Props) {
  return (
    <div className="bg-card border rounded-xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Metric Weights</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Drag sliders to adjust how much each metric influences the priority score.
          </p>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-2 transition-colors"
        >
          Reset defaults
        </button>
      </div>

      <div className="space-y-5">
        {METRICS.map((metric) => {
          const weight = weights[metric.key] ?? 50;
          return (
            <div key={metric.key} className="space-y-2">
              <div className="flex items-center justify-between">
                <Tooltip>
                  <TooltipTrigger className="flex items-center gap-2 cursor-help text-left">
                    <span className="text-base">{metric.icon}</span>
                    <span className="text-sm font-medium">{metric.label}</span>
                    {!metric.higherIsBetter && (
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4 text-amber-600 border-amber-300">
                        inverted
                      </Badge>
                    )}
                  </TooltipTrigger>
                  <TooltipContent side="right" className="max-w-56">
                    <p className="text-xs">{metric.description}</p>
                    {!metric.higherIsBetter && (
                      <p className="text-xs text-amber-400 mt-1">
                        Higher project score = lower priority (e.g., more effort = penalized)
                      </p>
                    )}
                  </TooltipContent>
                </Tooltip>
                <span
                  className="text-sm font-semibold tabular-nums w-8 text-right"
                  style={{ color: weight > 60 ? "#6366f1" : weight < 30 ? "#94a3b8" : "#64748b" }}
                >
                  {weight}
                </span>
              </div>
              <Slider
                min={0}
                max={100}
                step={5}
                value={weight}
                onValueChange={(v) => onChange(metric.key, v as number)}
                className="w-full"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
