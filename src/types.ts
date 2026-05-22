export type RecommendationLabel = 'trust' | 'review' | 'discard';

export interface TriageRow {
  pdb: string;
  pred: number;
  delta: number;
  regex: string;
  recommendation: RecommendationLabel;
  evidence: string;
}

export interface FailurePattern {
  cluster: string;
  count: number;
  systems: string;
}

export interface FailureModeRow {
  pdb: string;
  model: number;
  vina: number;
  mmgbsa: number;
  agent: RecommendationLabel;
  reason: string;
}

export interface AgentTraceStep {
  tool: string;
  result: string;
}

export interface ScoreData {
  label: string;
  score: number;
  description: string;
}
