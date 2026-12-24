import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile } from 'node:fs/promises';

test('browser progress can be exported and restored through the mobile dialog', async ({
  page,
}) => {
  await page.goto('/#/module/dna/experiment');
  await page.getByLabel(/Coding DNA/).fill('ATGAAATAA');
  await page.getByRole('button', { name: 'Mark module complete', exact: true }).click();
  await page.getByRole('button', { name: 'Progress', exact: true }).click();
  const downloadReady = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export progress' }).click();
  const download = await downloadReady;
  expect(download.suggestedFilename()).toMatch(/^sequence-lab-progress-.*\.json$/);
  const backupPath = (await download.path())!;
  const backup = JSON.parse(await readFile(backupPath, 'utf8'));
  expect(backup.format).toBe('sequence-lab-progress');
  expect(backup.progress.dnaWorkbench.input).toBe('ATGAAATAA');
  await page.evaluate(() => {
    localStorage.clear();
    location.hash = '#/';
  });
  await page.reload();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Progress', exact: true }).click();
  await page.getByLabel('Choose a progress backup (.json)').setInputFiles(backupPath);
  await expect(page.getByRole('button', { name: 'Use this progress' })).toBeVisible();
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  expect(result.violations).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: 'artifacts/mobile-progress.png' });
  await page.getByRole('button', { name: 'Use this progress' }).click();
  await page.getByRole('button', { name: 'Close progress' }).click();
  await page.getByRole('button', { name: /Continue your journey/ }).click();
  await expect(page.getByLabel(/Coding DNA/)).toHaveValue('ATGAAATAA');
  await expect(
    page.getByRole('button', { name: 'Module marked complete', exact: true }),
  ).toBeVisible();
});
