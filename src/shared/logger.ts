import { Logger, LogEntry } from './types';

export function createLogger(): Logger {
  const entries: LogEntry[] = [];
  let stepId = 0;

  return {
    log: (entry) => {
      entries.push({
        ...entry,
        stepId: stepId++,
        timestamp: Date.now(),
      });
    },
    getEntries: () => entries,
    clear: () => {
      entries.length = 0;
      stepId = 0;
    },
  };
}
