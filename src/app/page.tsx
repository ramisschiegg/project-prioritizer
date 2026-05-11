"use client";

import { useState, useEffect, useCallback } from "react";
import { Project, MetricWeight } from "@/types";
import { DEFAULT_WEIGHTS, PROJECT_COLORS, computeScore } from "@/lib/metrics";
import { loadProjects, saveProjects, loadWeights, saveWeights } from "@/lib/storage";
import { MetricWeightPanel } from "@/components/MetricWeightPanel";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectFormDialog } from "@/components/ProjectFormDialog";
import { PrioritizationMatrix } from "@/components/PrioritizationMatrix";
import { Button } from "@/components/ui/button";

const SAMPLE_PROJECTS: Omit<Project, "id" | "createdAt">[] = [
  {
    name: "Customer Portal Redesign",
    description: "Modernize the customer portal UX to reduce churn and improve NPS.",
    owner: "Product Team",
    color: PROJECT_COLORS[0],
    scores: { strategicAlignment: 9, roi: 8, urgency: 7, effort: 6, risk: 4, stakeholderImpact: 8, resourceAvailability: 7, innovationPotential: 5 },
  },
  {
    name: "AI-Powered Analytics",
    description: "Integrate ML models to provide predictive insights to customers.",
    owner: "Data Team",
    color: PROJECT_COLORS[1],
    scores: { strategicAlignment: 8, roi: 9, urgency: 5, effort: 8, risk: 7, stakeholderImpact: 7, resourceAvailability: 5, innovationPotential: 10 },
  },
  {
    name: "Security Compliance Audit",
    description: "Achieve SOC 2 Type II certification to unlock enterprise sales.",
    owner: "Security",
    color: PROJECT_COLORS[2],
    scores: { strategicAlignment: 7, roi: 7, urgency: 9, effort: 5, risk: 3, stakeholderImpact: 6, resourceAvailability: 8, innovationPotential: 2 },
  },
  {
    name: "Mobile App v2",
    description: "Full rebuild of the mobile app with offline support and push notifications.",
    owner: "Mobile Team",
    color: PROJECT_COLORS[3],
    scores: { strategicAlignment: 6, roi: 6, urgency: 4, effort: 9, risk: 6, stakeholderImpact: 8, resourceAvailability: 4, innovationPotential: 6 },
  },
];

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [weights, setWeights] = useState<MetricWeight>(DEFAULT_WEIGHTS);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setProjects(loadProjects());
    setWeights(loadWeights());
    setMounted(true);
  }, []);

  const persistProjects = useCallback((updated: Project[]) => {
    setProjects(updated);
    saveProjects(updated);
  }, []);

  const persistWeights = useCallback((updated: MetricWeight) => {
    setWeights(updated);
    saveWeights(updated);
  }, []);

  function handleWeightChange(key: string, value: number) {
    persistWeights({ ...weights, [key]: value });
  }

  function handleResetWeights() {
    persistWeights(DEFAULT_WEIGHTS);
  }

  function handleAddProject(data: Omit<Project, "id" | "createdAt">) {
    const project: Project = { ...data, id: crypto.randomUUID(), createdAt: Date.now() };
    persistProjects([...projects, project]);
  }

  function handleEditProject(data: Omit<Project, "id" | "createdAt">) {
    if (!editingProject) return;
    const updated = projects.map((p) =>
      p.id === editingProject.id ? { ...p, ...data } : p
    );
    persistProjects(updated);
    setEditingProject(null);
  }

  function handleDelete(id: string) {
    persistProjects(projects.filter((p) => p.id !== id));
  }

  function handleLoadSamples() {
    const samples: Project[] = SAMPLE_PROJECTS.map((s, i) => ({
      ...s,
      id: crypto.randomUUID(),
      createdAt: Date.now() + i,
    }));
    persistProjects(samples);
  }

  const sortedProjects = [...projects].sort(
    (a, b) => computeScore(b, weights) - computeScore(a, weights)
  );

  const usedColors = projects.map((p) => p.color);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight">Project Prioritizer</h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Weight your metrics · Score your projects · Make data-driven decisions
            </p>
          </div>
          <div className="flex items-center gap-2">
            {projects.length === 0 && (
              <Button variant="outline" size="sm" onClick={handleLoadSamples}>
                Load sample data
              </Button>
            )}
            <Button
              size="sm"
              onClick={() => {
                setEditingProject(null);
                setDialogOpen(true);
              }}
            >
              + Add Project
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-8">
          {/* Left panel: metric weights */}
          <aside className="lg:sticky lg:top-24 self-start">
            <MetricWeightPanel
              weights={weights}
              onChange={handleWeightChange}
              onReset={handleResetWeights}
            />
          </aside>

          {/* Right panel: ranked projects */}
          <div className="space-y-6">
            {projects.length === 0 ? (
              <div className="border-2 border-dashed rounded-xl p-16 text-center space-y-3">
                <p className="text-2xl">📋</p>
                <p className="font-semibold text-muted-foreground">No projects yet</p>
                <p className="text-sm text-muted-foreground">
                  Add your first project or load sample data to see prioritization in action.
                </p>
                <div className="flex gap-2 justify-center pt-2">
                  <Button variant="outline" onClick={handleLoadSamples}>
                    Load sample data
                  </Button>
                  <Button onClick={() => { setEditingProject(null); setDialogOpen(true); }}>
                    + Add Project
                  </Button>
                </div>
              </div>
            ) : (
              <>
                {/* Summary bar */}
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">{projects.length}</span>{" "}
                    project{projects.length !== 1 ? "s" : ""} ranked by weighted priority score
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => { setEditingProject(null); setDialogOpen(true); }}
                  >
                    + Add Project
                  </Button>
                </div>

                {/* Ranked list */}
                <div className="space-y-4">
                  {sortedProjects.map((project, i) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      rank={i + 1}
                      weights={weights}
                      onEdit={() => {
                        setEditingProject(project);
                        setDialogOpen(true);
                      }}
                      onDelete={() => handleDelete(project.id)}
                    />
                  ))}
                </div>

                {/* Matrix */}
                <PrioritizationMatrix projects={projects} weights={weights} />
              </>
            )}
          </div>
        </div>
      </main>

      <ProjectFormDialog
        open={dialogOpen}
        project={editingProject}
        usedColors={usedColors}
        onSave={editingProject ? handleEditProject : handleAddProject}
        onClose={() => {
          setDialogOpen(false);
          setEditingProject(null);
        }}
      />
    </div>
  );
}
