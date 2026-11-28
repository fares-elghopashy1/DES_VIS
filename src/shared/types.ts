export interface LogEntry {
  type: 'init' | 'key-schedule' | 'round' | 'operation' | 'permutation' | 'block' | 'padding' | 'final';
  stepId: number;
  timestamp: number;
  description: string;
  inputs?: Record<string, unknown>;
  outputs?: Record<string, unknown>;
  diffs?: Array<{ index: number; before: number; after: number }>;
  metadata?: Record<string, unknown>;
}

export interface Logger {
  log: (entry: Omit<LogEntry, 'stepId' | 'timestamp'>) => void;
  getEntries: () => LogEntry[];
  clear: () => void;
}

export type DesDirection = 'encrypt' | 'decrypt';

export interface DesRun {
  key: Uint8Array;
  input: Uint8Array;
  output: Uint8Array;
  direction: DesDirection;
  logs: LogEntry[];
}
