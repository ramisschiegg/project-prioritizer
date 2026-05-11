"use client";

import { useState, useEffect } from "react";
import { Project, ProjectScore } from "@/types";
import { METRICS, PROJECT_COLORS } from "@/lib/metrics";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

interface Props {
  open: boolean;
  project?: Project | null;
  usedColors: string[];
  onSave: (project: Omit<Project, "id" | "createdAt">) => void;
  onClose: () => void;
}

const DEFAULT_SCORES: ProjectScore = Object.fromEntries(
  METRICS.map((m) => [m.key, 5])
);

export function ProjectFormDialog({ open, project, usedColors, onSave, onClose }: Props) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [owner, setOwner] = useState("");
  const [scores, setScores] = useState<ProjectScore>(DEFAULT_SCORES);
  const [color, setColor] = useState(PROJECT_COLORS[0]);

  useEffect(() => {
    if (project) {
      setName(project.name);
      setDescription(project.description);
      setOwner(project.owner);
      setScores({ ...DEFAULT_SCORES, ...project.scores });
      setColor(project.color);
    } else {
      setName("");
      setDescription("");
      setOwner("");
      setScores(DEFAULT_SCORES);
      // Pick first unused color
      const unused = PROJECT_COLORS.find((c) => !usedColors.includes(c));
      setColor(unused ?? PROJECT_COLORS[0]);
    }
  }, [project, open, usedColors]);

  function handleSave() {
    if (!name.trim()) return;
    onSave({ name: name.trim(), description, owner, scores, color });
    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{project ? "Edit Project" : "Add Project"}</DialogTitle>
        </DialogHeader>

        <div className="space-y-5 py-2">
          {/* Basic info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5 col-span-2">
              <Label htmlFor="name">Project Name *</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Customer Portal Redesign"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="owner">Owner</Label>
              <Input
                id="owner"
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
                placeholder="e.g. Jane Smith"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Color Tag</Label>
              <div className="flex gap-2 flex-wrap">
                {PROJECT_COLORS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className="w-6 h-6 rounded-full border-2 transition-transform hover:scale-110"
                    style={{
                      backgroundColor: c,
                      borderColor: color === c ? "#1e293b" : "transparent",
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-1.5 col-span-2">
              <Label htmlFor="desc">Description</Label>
              <Textarea
                id="desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief project description..."
                rows={2}
              />
            </div>
          </div>

          {/* Metric scores */}
          <div>
            <p className="text-sm font-semibold mb-1">Rate this project on each metric (1–10)</p>
            <p className="text-xs text-muted-foreground mb-4">
              Be objective. Use the metric descriptions to calibrate your scores.
            </p>
            <div className="space-y-5">
              {METRICS.map((metric) => {
                const val = scores[metric.key] ?? 5;
                return (
                  <div key={metric.key} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span>{metric.icon}</span>
                        <div>
                          <span className="text-sm font-medium">{metric.label}</span>
                          <p className="text-[11px] text-muted-foreground leading-tight">{metric.description}</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold tabular-nums w-6 text-right">{val}</span>
                    </div>
                    <Slider
                      min={1}
                      max={10}
                      step={1}
                      value={val}
                      onValueChange={(v) =>
                        setScores((prev) => ({ ...prev, [metric.key]: v as number }))
                      }
                    />
                    <div className="flex justify-between text-[10px] text-muted-foreground">
                      <span>{metric.higherIsBetter ? "Low" : "Low (better)"}</span>
                      <span>{metric.higherIsBetter ? "High (better)" : "High (worse)"}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!name.trim()}>
            {project ? "Save Changes" : "Add Project"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
