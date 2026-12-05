export type PriorityLevel = "low" | "medium" | "high" | string;

export interface TranscriptTurn {
  speaker: string;
  timestamp?: string | null;
  text: string;
}

export interface ActionItem {
  task: string;
  assignee?: string | null;
  due_date?: string | null;
  priority: PriorityLevel;
}

export interface DecisionItem {
  decision: string;
  context?: string | null;
}

export interface MeetingAnalysisResult {
  title: string;
  summary: string;
  key_topics: string[];
  decisions: DecisionItem[];
  action_items: ActionItem[];
  transcript: TranscriptTurn[];
}