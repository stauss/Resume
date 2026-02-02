
export enum ProjectStatus {
  ACTIVE = 'Active',
  PAUSED = 'Paused',
  BLOCKED = 'Blocked',
  ARCHIVED = 'Archived'
}

export enum ProjectStage {
  IDEA = 'Idea',
  PROTOTYPE = 'Prototype',
  BUILD = 'Build',
  BETA = 'Beta',
  SHIPPED = 'Shipped'
}

export type AttachmentType = 'folder' | 'file' | 'url';

export interface Attachment {
  id: string;
  name: string;
  type: AttachmentType;
  path: string;
}

export interface DevCommand {
  id: string;
  name: string;
  command: string;
  port?: number;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'error' | 'warn';
  message: string;
  commandId?: string;
  fingerprint?: string;
  count?: number;
}

export interface ProjectNote {
  id: string;
  content: string;
  timestamp: string;
  filePath?: string; // For anchored notes
}

export interface DecisionEntry {
  id: string;
  title: string;
  rationale: string;
  timestamp: string;
  type: 'pivot' | 'decision' | 'milestone';
}

export interface Snapshot {
  id: string;
  summary: string;
  timestamp: string;
  version?: string;
}

export interface Project {
  id: string;
  name: string;
  status: ProjectStatus;
  stage: ProjectStage;
  lastActivity: string;
  path: string;
  ide: 'VS Code' | 'Cursor' | 'IntelliJ';
  runbook: string;
  nextSteps: string[];
  attachments: Attachment[];
  commands: DevCommand[];
  notes: ProjectNote[];
  history: DecisionEntry[];
  snapshots: Snapshot[];
  errorCount: number;
  hasFigmaChanges: boolean;
}

export interface SidebarFilter {
  id: string;
  label: string;
  icon: string;
  count?: number;
}
