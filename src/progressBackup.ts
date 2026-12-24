import { readProgress } from './state';
import type { Progress } from './state';

export const maxBackupBytes = 100_000;

export function createProgressBackup(progress: Progress) {
  return JSON.stringify(
    {
      format: 'sequence-lab-progress',
      version: 1,
      exportedAt: new Date().toISOString(),
      progress,
    },
    null,
    2,
  );
}

export function readProgressBackup(text: string): { progress: Progress; exportedAt: string } {
  if (new TextEncoder().encode(text).length > maxBackupBytes) {
    throw new Error('This file is too large to be a progress backup. Choose a file under 100 KB.');
  }
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('This file could not be read. Choose a Sequence Lab progress backup (.json).');
  }
  if (
    !data ||
    data.format !== 'sequence-lab-progress' ||
    data.version !== 1 ||
    !data.progress ||
    typeof data.progress !== 'object' ||
    Array.isArray(data.progress) ||
    !Array.isArray(data.progress.completed) ||
    !Array.isArray(data.progress.lessons) ||
    !['guided', 'explore'].includes(data.progress.mode) ||
    !['quick', 'full'].includes(data.progress.itinerary) ||
    typeof data.exportedAt !== 'string' ||
    !Number.isFinite(Date.parse(data.exportedAt))
  ) {
    throw new Error(
      'This is not a supported Sequence Lab progress backup. Export a new backup from Progress.',
    );
  }
  return {
    progress: readProgress({ getItem: () => JSON.stringify(data.progress) }),
    exportedAt: data.exportedAt,
  };
}
