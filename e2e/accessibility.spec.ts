import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';

test('learning screens meet automated WCAG A and AA checks', async ({ page }) => {
  test.setTimeout(90000);
  const report = [];
  for (const route of [
    '',
    'module/dna/learn',
    'module/dna/notes',
    'module/dna/experiment',
    'module/immune/experiment',
    'module/vdj/experiment',
    'module/sequencing/experiment',
    'module/repertoire/experiment',
    'module/irepertoire/experiment',
    'visit',
    'sources',
  ]) {
    await page.goto(`/#/${route}`);
    if (route.endsWith('experiment')) await expect(page.locator('.lab-heading')).toBeVisible();
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    report.push({ route, violations: result.violations });
  }
  await mkdir('artifacts', { recursive: true });
  await writeFile('artifacts/accessibility.json', JSON.stringify(report, null, 2));
  expect(
    report
      .filter((r) => r.violations.length)
      .map((r) => ({
        route: r.route,
        issues: r.violations.map((v) => `${v.id}: ${v.nodes.length} elements`),
      })),
  ).toEqual([]);
});
