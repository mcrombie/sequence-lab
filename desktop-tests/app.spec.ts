import { _electron as electron, expect, test } from '@playwright/test';
import type { ElectronApplication } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

test('packaged desktop works offline, transfers progress, and remembers it after relaunch', async () => {
  await mkdir('.run', { recursive: true });
  await mkdir('artifacts', { recursive: true });
  const profile = await mkdtemp(path.resolve('.run/desktop-test-'));
  const backupPath = path.join(profile, 'progress.json');
  const executablePath =
    process.env.SEQUENCE_LAB_EXECUTABLE || path.resolve('release/win-unpacked/Sequence Lab.exe');
  const launch = () =>
    electron.launch({
      executablePath,
      env: {
        ...process.env,
        ELECTRON_RUN_AS_NODE: '',
        SEQUENCE_LAB_TEST_MODE: '1',
        SEQUENCE_LAB_TEST_PROFILE: profile,
      },
    });
  let desktop: ElectronApplication | undefined;
  try {
    desktop = await launch();
    const page = await desktop.firstWindow();
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await expect(page.getByRole('heading', { name: /Small sequences/ })).toBeVisible();
    expect(await desktop.evaluate(({ app }) => app.isPackaged)).toBe(true);
    const renderers = await desktop.evaluate(({ app }) =>
      app.getAppMetrics().filter((process) => process.type === 'Tab'),
    );
    expect(renderers.length).toBeGreaterThan(0);
    expect(renderers.every((process) => process.sandboxed)).toBe(true);
    expect(
      await page.evaluate(() => ['require', 'process'].filter((key) => key in window)),
    ).toEqual([]);
    await desktop.context().setOffline(true);
    await page.reload();
    await expect(page.getByRole('heading', { name: /Small sequences/ })).toBeVisible();
    const screenshot = async (filename: string) => {
      const png = await desktop!.evaluate(async ({ BrowserWindow }) =>
        (
          await BrowserWindow.getAllWindows()[0].webContents.capturePage(undefined, {
            stayHidden: true,
            stayAwake: true,
          })
        )
          .toPNG()
          .toString('base64'),
      );
      await writeFile(filename, Buffer.from(png, 'base64'));
    };
    await screenshot('artifacts/windows-app-home.png');

    const experiments = [
      ['dna', 'A small edit. A different message.'],
      ['immune', 'Diversity first. Selection next.'],
      ['vdj', /Build a little biological possibility/],
      ['sequencing', 'Twelve molecules. Many observations.'],
      ['repertoire', 'Every repertoire tells a population story.'],
      ['irepertoire', 'Start with a question worth asking.'],
    ] as const;
    for (const [id, title] of experiments) {
      await page.evaluate((module) => {
        location.hash = `#/module/${module}/experiment`;
      }, id);
      await expect(page.getByRole('heading', { name: title })).toBeVisible();
    }

    await page.evaluate(() => {
      location.hash = '#/module/dna/experiment';
    });
    await page.getByLabel(/Coding DNA/).fill('ATGGAGTAA');
    await page.getByRole('button', { name: 'Mark module complete', exact: true }).click();
    await page.getByRole('button', { name: 'Progress', exact: true }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    const accessibility = await new AxeBuilder({ page })
      // Electron has no Target.createTarget API; this app has no frames to aggregate.
      .setLegacyMode()
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(accessibility.violations).toEqual([]);
    await screenshot('artifacts/desktop-progress.png');
    await desktop.evaluate(({ session }, savePath) => {
      session.defaultSession.once('will-download', (_event, item) => item.setSavePath(savePath));
    }, backupPath);
    await page.getByRole('button', { name: 'Export progress' }).click();
    await expect
      .poll(async () => {
        try {
          return JSON.parse(await readFile(backupPath, 'utf8')).progress.dnaWorkbench.input;
        } catch {
          return '';
        }
      })
      .toBe('ATGGAGTAA');

    const exported = JSON.parse(await readFile(backupPath, 'utf8'));
    exported.progress.dnaGuide.note = 'My backup keeps this explanation.';
    exported.progress.completed = ['dna', 'immune'];
    await writeFile(backupPath, JSON.stringify(exported));
    await page.getByLabel('Choose a progress backup (.json)').setInputFiles(backupPath);
    await expect(page.getByRole('button', { name: 'Use this progress' })).toBeVisible();
    expect(
      await page.evaluate(
        () => JSON.parse(localStorage.getItem('sequence-lab.progress.v1')!).completed,
      ),
    ).toEqual(['dna']);
    await page.getByRole('button', { name: 'Use this progress' }).click();
    await expect(page.getByText(/Progress restored/)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await page.getByRole('button', { name: /Continue your journey/ }).click();
    await expect(page.getByLabel(/Coding DNA/)).toHaveValue('ATGGAGTAA');
    await page.getByRole('button', { name: 'Progress', exact: true }).click();
    await page.getByLabel('Choose a progress backup (.json)').setInputFiles({
      name: 'broken.json',
      mimeType: 'application/json',
      buffer: Buffer.from('{broken'),
    });
    await expect(page.getByRole('alert')).toContainText('could not be read');
    await expect(page.getByRole('button', { name: 'Use this progress' })).toHaveCount(0);
    await page.keyboard.press('Escape');

    // Verify external links without opening the user's browser during automated testing.
    await desktop.evaluate(({ shell }) => {
      const state = globalThis as typeof globalThis & { openedReferences: string[] };
      state.openedReferences = [];
      shell.openExternal = async (url: string) => {
        state.openedReferences.push(url);
      };
    });
    await page.evaluate(() => {
      window.open('https://irepertoire.com/technology/');
      window.open('file:///C:/Windows/win.ini');
    });
    await expect
      .poll(() =>
        desktop!.evaluate(
          () => (globalThis as typeof globalThis & { openedReferences: string[] }).openedReferences,
        ),
      )
      .toEqual(['https://irepertoire.com/technology/']);
    expect(desktop.windows().length).toBe(1);
    expect(await page.evaluate(async () => (await fetch('/package.json')).status)).toBe(404);

    await page.evaluate(() => {
      location.hash = '#/visit';
    });
    await expect(page.getByRole('button', { name: 'Print visit guide' })).toBeVisible();
    const pdfLength = await desktop.evaluate(
      async ({ BrowserWindow }) =>
        (await BrowserWindow.getAllWindows()[0].webContents.printToPDF({ printBackground: true }))
          .length,
    );
    expect(pdfLength).toBeGreaterThan(10_000);
    expect(errors).toEqual([]);
    await desktop.close();
    desktop = await launch();
    const reopened = await desktop.firstWindow();
    await expect(reopened.getByRole('heading', { name: /Small sequences/ })).toBeVisible();
    const restored = await reopened.evaluate(() =>
      JSON.parse(localStorage.getItem('sequence-lab.progress.v1')!),
    );
    expect(restored.completed).toEqual(['dna', 'immune']);
    expect(restored.dnaGuide.note).toBe('My backup keeps this explanation.');
    expect(restored.dnaWorkbench.input).toBe('ATGGAGTAA');
  } finally {
    await desktop?.close();
  }
});
