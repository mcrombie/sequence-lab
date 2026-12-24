import { useEffect, useRef, useState } from 'react';
import { Download, FolderOpen, X } from 'lucide-react';
import type { Progress } from '../state';
import { createProgressBackup, maxBackupBytes, readProgressBackup } from '../progressBackup';

export default function ProgressDialog({
  progress,
  saved,
  onImport,
  onClose,
}: {
  progress: Progress;
  saved: boolean;
  onImport: (progress: Progress) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const request = useRef(0);
  const [backup, setBackup] = useState<ReturnType<typeof readProgressBackup> | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
    return () => {
      request.current += 1;
    };
  }, []);

  function exportProgress() {
    const blob = new Blob([createProgressBackup(progress)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sequence-lab-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
    setNotice('Backup prepared. Keep the downloaded file somewhere you can find it again.');
  }

  async function chooseBackup(file?: File) {
    const id = ++request.current;
    setBackup(null);
    setError('');
    setNotice('');
    if (!file) return;
    try {
      if (file.size > maxBackupBytes) throw new Error('Choose a progress backup under 100 KB.');
      const next = readProgressBackup(await file.text());
      if (id === request.current) setBackup(next);
    } catch (reason) {
      if (id === request.current) {
        setError(reason instanceof Error ? reason.message : 'The backup could not be read.');
      }
    }
  }

  return (
    <dialog
      ref={ref}
      className="glossary-dialog progress-dialog"
      aria-labelledby="progress-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
    >
      <div className="glossary-header">
        <div>
          <p className="eyebrow">Your learning, wherever you go</p>
          <h2 id="progress-title">Keep your place.</h2>
        </div>
        <button className="icon-button" aria-label="Close progress" onClick={onClose}>
          <X size={21} />
        </button>
      </div>
      <div className="progress-dialog-body">
        <p>
          {saved
            ? 'Progress saves automatically in this app.'
            : 'Progress lasts for this session because local storage is unavailable.'}{' '}
          A backup lets you move between the browser and desktop app, or keep a spare copy.
        </p>
        <section>
          <h3>Save a backup</h3>
          <p>
            {progress.completed.length} of 6 modules marked complete · {progress.lessons.length}{' '}
            lessons checked off
          </p>
          <p className="small-copy">
            Includes your DNA walkthrough notes, workbench settings, and place in the course. Other
            experiment settings, quiz answers, and starred visit questions are temporary.
          </p>
          <button className="button primary" onClick={exportProgress}>
            <Download size={17} />
            Export progress
          </button>
        </section>
        <section>
          <h3>Bring your progress here</h3>
          <p>Export from the app you used before, then choose that backup here.</p>
          <label className="backup-file-label" htmlFor="progress-backup">
            <FolderOpen size={17} />
            Choose a progress backup (.json)
          </label>
          <input
            id="progress-backup"
            type="file"
            accept=".json,application/json"
            onChange={(event) => void chooseBackup(event.target.files?.[0])}
          />
          {backup && (
            <div className="backup-preview" role="status">
              <p>
                <strong>Backup from {new Date(backup.exportedAt).toLocaleString()}</strong>
              </p>
              <p>
                {backup.progress.completed.length} modules marked complete ·{' '}
                {backup.progress.lessons.length} lessons checked off
                {backup.progress.dnaGuide.note ? ' · Includes your DNA note' : ''}
              </p>
              <p>
                This replaces the progress currently saved here. Export your current progress first
                if you want to keep both.
              </p>
              <button
                className="button primary"
                onClick={() => {
                  onImport(backup.progress);
                  setBackup(null);
                  setNotice('Progress restored. Close this window to return to your journey.');
                }}
              >
                Use this progress
              </button>
            </div>
          )}
        </section>
        {error && (
          <p className="backup-error" role="alert">
            {error}
          </p>
        )}
        {notice && (
          <p className="backup-notice" role="status">
            {notice}
          </p>
        )}
      </div>
    </dialog>
  );
}
