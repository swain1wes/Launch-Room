"use client";

import { useState, useEffect, useCallback } from "react";
import type { Launch, NewLaunchFormData, StageId, ChecklistItem } from "./types";
import { mockLaunches, getDefaultChecklist } from "./data";
import { STAGE_ORDER } from "./types";

const STORAGE_KEY = "launch-room-launches";

function generateId(): string {
  return `launch-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function calcReadiness(launch: Launch): number {
  const stagesCompleted: number[] = [];
  for (const stage of STAGE_ORDER) {
    const items = launch.checklist[stage];
    if (!items || items.length === 0) continue;
    const done = items.filter((i) => i.completed).length;
    stagesCompleted.push(done / items.length);
  }
  if (stagesCompleted.length === 0) return 0;
  const avg = stagesCompleted.reduce((a, b) => a + b, 0) / STAGE_ORDER.length;
  return Math.round(avg * 100);
}

function loadLaunches(): Launch[] {
  if (typeof window === "undefined") return mockLaunches;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return mockLaunches;
    return JSON.parse(raw) as Launch[];
  } catch {
    return mockLaunches;
  }
}

function saveLaunches(launches: Launch[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(launches));
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useLaunches() {
  const [launches, setLaunchesState] = useState<Launch[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setLaunchesState(loadLaunches());
    setHydrated(true);
  }, []);

  const setLaunches = useCallback(
    (next: Launch[] | ((prev: Launch[]) => Launch[])) => {
      setLaunchesState((prev) => {
        const updated = typeof next === "function" ? next(prev) : next;
        saveLaunches(updated);
        return updated;
      });
    },
    []
  );

  const createLaunch = useCallback(
    (formData: NewLaunchFormData): Launch => {
      const now = new Date().toISOString();
      const newLaunch: Launch = {
        id: generateId(),
        ...formData,
        currentStage: "intake",
        status: "mission-active",
        readinessScore: 0,
        createdAt: now,
        updatedAt: now,
        checklist: {
          intake: getDefaultChecklist("intake"),
        },
        activity: [
          {
            id: `act-${Date.now()}`,
            timestamp: now,
            agent: "Commander",
            action: `Project created for ${formData.businessName}`,
            stage: "intake",
          },
        ],
      };
      setLaunches((prev) => [newLaunch, ...prev]);
      return newLaunch;
    },
    [setLaunches]
  );

  const toggleChecklistItem = useCallback(
    (launchId: string, stage: StageId, itemId: string) => {
      setLaunches((prev) =>
        prev.map((l) => {
          if (l.id !== launchId) return l;
          const stageItems = l.checklist[stage] ?? [];
          const updated: ChecklistItem[] = stageItems.map((item) =>
            item.id === itemId ? { ...item, completed: !item.completed } : item
          );
          const newChecklist = { ...l.checklist, [stage]: updated };
          const tempLaunch = { ...l, checklist: newChecklist };
          return {
            ...tempLaunch,
            readinessScore: calcReadiness(tempLaunch),
            updatedAt: new Date().toISOString(),
          };
        })
      );
    },
    [setLaunches]
  );

  const advanceStage = useCallback(
    (launchId: string) => {
      setLaunches((prev) =>
        prev.map((l) => {
          if (l.id !== launchId) return l;
          const currentIdx = STAGE_ORDER.indexOf(l.currentStage);
          if (currentIdx >= STAGE_ORDER.length - 1) return l;
          const nextStage = STAGE_ORDER[currentIdx + 1];
          const now = new Date().toISOString();
          const newChecklist = {
            ...l.checklist,
            [nextStage]: getDefaultChecklist(nextStage),
          };
          const newActivity = [
            {
              id: `act-${Date.now()}`,
              timestamp: now,
              agent: "Commander",
              action: `Stage advanced to ${nextStage.toUpperCase()}`,
              stage: nextStage,
            },
            ...l.activity,
          ];
          return {
            ...l,
            currentStage: nextStage,
            checklist: newChecklist,
            activity: newActivity,
            updatedAt: now,
            status:
              nextStage === "launch" ? ("ready-for-liftoff" as const) : l.status,
          };
        })
      );
    },
    [setLaunches]
  );

  return {
    launches,
    hydrated,
    createLaunch,
    toggleChecklistItem,
    advanceStage,
  };
}
