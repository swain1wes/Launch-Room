// ─── Launch Stages ────────────────────────────────────────────────────────────

export type StageId =
  | "intake"
  | "research"
  | "brand"
  | "copy"
  | "build"
  | "seo"
  | "qa"
  | "launch";

export const STAGE_ORDER: StageId[] = [
  "intake",
  "research",
  "brand",
  "copy",
  "build",
  "seo",
  "qa",
  "launch",
];

export const STAGE_LABELS: Record<StageId, string> = {
  intake: "Intake",
  research: "Research",
  brand: "Brand Direction",
  copy: "Copywriting",
  build: "Website Build",
  seo: "SEO",
  qa: "QA",
  launch: "Launch",
};

export const STAGE_ICONS: Record<StageId, string> = {
  intake: "📋",
  research: "🔭",
  brand: "🎨",
  copy: "✍️",
  build: "⚙️",
  seo: "📡",
  qa: "🔍",
  launch: "🚀",
};

// ─── Status Types ─────────────────────────────────────────────────────────────

export type LaunchStatus =
  | "mission-active"
  | "on-hold"
  | "ready-for-liftoff"
  | "launched";

export type AgentStatus = "standby" | "active" | "running" | "complete";

// ─── Checklist Item ───────────────────────────────────────────────────────────

export interface ChecklistItem {
  id: string;
  label: string;
  completed: boolean;
}

// ─── Activity Event ───────────────────────────────────────────────────────────

export interface ActivityEvent {
  id: string;
  timestamp: string;
  agent: string;
  action: string;
  stage: StageId;
}

// ─── Launch (Client Project) ──────────────────────────────────────────────────

export interface Launch {
  id: string;
  businessName: string;
  industry: string;
  location: string;
  websiteGoal: string;
  primaryCTA: string;
  servicesOffered: string;
  brandVibe: string;
  contactInfo: string;
  notes: string;
  currentStage: StageId;
  status: LaunchStatus;
  readinessScore: number; // 0–100
  createdAt: string;
  updatedAt: string;
  checklist: Partial<Record<StageId, ChecklistItem[]>>;
  activity: ActivityEvent[];
}

// ─── AI Crew Agent ────────────────────────────────────────────────────────────

export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  exampleAction: string;
  status: AgentStatus;
  specialty: string;
  icon: string;
  color: string;
  mockOutput: string;
  nextStep: { label: string; href: string };
}

// ─── Blueprint ────────────────────────────────────────────────────────────────

export type BlueprintCategory =
  | "hero"
  | "cta"
  | "services"
  | "faq"
  | "trust"
  | "color"
  | "layout";

export interface Blueprint {
  id: string;
  name: string;
  category: BlueprintCategory;
  description: string;
  tags: string[];
  industry?: string;
  preview: string; // emoji or color swatch
}

// ─── New Launch Form ──────────────────────────────────────────────────────────

export type NewLaunchFormData = Omit<
  Launch,
  | "id"
  | "currentStage"
  | "status"
  | "readinessScore"
  | "createdAt"
  | "updatedAt"
  | "checklist"
  | "activity"
>;
