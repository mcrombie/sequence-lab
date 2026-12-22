import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
const labs = ['dna', 'immune', 'vdj', 'sequencing', 'repertoire', 'irepertoire'];
const titles = [
  'A small edit. A different message.',
  'Diversity first. Selection next.',
  'Build a little biological possibility.',
  'Twelve molecules. Many observations.',
  'Every repertoire tells a population story.',
  'Start with a question worth asking.',
];
async function openLab(page: Page, id: string) {
  await page.goto(`/#/module/${id}/experiment`);
  await expect(page.getByRole('heading', { name: titles[labs.indexOf(id)] })).toBeVisible();
}

test('desktop learning, persistent progress, glossary, and visit preparation', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Small sequences/ })).toBeVisible();
  await page.screenshot({ path: 'artifacts/desktop-home.png', fullPage: true });
  await page.getByRole('button', { name: 'The 30-minute orientation', exact: false }).click();
  await expect(page.getByRole('heading', { name: 'Start with a question.' })).toBeVisible();
  await page.getByText('More context and sources', { exact: true }).click();
  await page.getByRole('button', { name: 'Read the full DNA lessons' }).click();
  await page.getByRole('button', { name: 'Mark read & next lesson' }).click();
  await expect(page.getByRole('heading', { name: 'Two strands, four bases' })).toBeVisible();
  await page.getByRole('button', { name: 'Mark module complete', exact: true }).click();
  await page.reload();
  await expect(
    page.getByRole('button', { name: 'Module marked complete', exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Glossary', exact: true }).click();
  await page.getByRole('textbox', { name: 'Search glossary' }).fill('molecular identifier');
  await expect(page.getByRole('dialog').getByRole('heading', { name: 'UMI' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.goto('/#/visit');
  await page.getByRole('button', { name: 'Take the full-course review' }).click();
  await expect(page.locator('fieldset.question')).toHaveCount(6);
  await expect(page.getByRole('button', { name: /How do you help a researcher/ })).toBeVisible();
  expect(errors).toEqual([]);
});

test('DNA and receptor controls change actual sequence outputs', async ({ page }) => {
  await openLab(page, 'dna');
  await expect(page.locator('.peptide-beads b')).toHaveCount(8);
  await page.getByRole('button', { name: 'Early stop', exact: true }).click();
  await expect(page.locator('.peptide-beads b')).toHaveCount(2);
  await page.getByRole('button', { name: 'One-base deletion' }).click();
  await expect(page.getByRole('heading', { name: /Frameshift:/ })).toBeVisible();
  await page.getByLabel('Coding DNA', { exact: false }).fill('ACGN');
  await expect(page.getByRole('alert')).toBeVisible();
  await page.getByRole('button', { name: 'Reset experiment' }).click();
  await page.screenshot({ path: 'artifacts/dna-workbench.png', fullPage: true });
  await openLab(page, 'vdj');
  await page.getByLabel('Receptor chain').selectOption('TRA');
  await expect(page.getByRole('group', { name: 'D Diversity' })).toHaveCount(0);
  await expect(page.getByText('This is a VJ chain.', { exact: false })).toBeVisible();
  await page.getByLabel('First junction additions').fill('A');
  await expect(page.getByText('Shifted', { exact: true })).toBeVisible();
  await page.getByLabel('First junction additions').fill('GCA');
  await expect(page.getByText('In frame', { exact: true })).toBeVisible();
  await page.getByLabel('Receptor chain').selectOption('TRB');
  await page.screenshot({ path: 'artifacts/receptor-builder.png', fullPage: true });
});

test('immune selection and sequencing pipeline run through their stages', async ({ page }) => {
  await openLab(page, 'immune');
  await page.getByRole('button', { name: 'Introduce target' }).click();
  await page.getByRole('button', { name: 'Expand compatible clone' }).click();
  await expect(page.getByRole('img', { name: /44 cells/ })).toBeVisible();
  await page.getByRole('button', { name: 'Let response contract' }).click();
  await expect(page.getByRole('img', { name: /28 cells/ })).toBeVisible();
  await page.getByLabel('Cell population').selectOption('T');
  await page.getByLabel('Peptide presented on compatible MHC').uncheck();
  await page.getByRole('button', { name: 'Introduce target' }).click();
  await page.getByRole('button', { name: 'Expand compatible clone' }).click();
  await expect(page.getByRole('status')).toContainText('presentation is absent');
  await openLab(page, 'sequencing');
  await page.getByRole('button', { name: 'Generate reads' }).click();
  await expect(page.locator('.fastq-record')).toContainText('@synthetic_');
  await page.getByLabel('File format').selectOption('FASTA');
  await expect(page.locator('.fastq-record')).toContainText('>synthetic_');
  await page.getByRole('button', { name: 'Next: Filter' }).click();
  await expect(
    page.getByRole('heading', { name: 'Cleaner data comes with a trade-off' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Next: Group UMIs' }).click();
  await page.getByRole('button', { name: 'Compare consensus →' }).first().click();
  await expect(page.locator('.pipeline-results .alignment')).toBeVisible();
  await page.screenshot({ path: 'artifacts/sequencing-pipeline.png', fullPage: true });
  await page.getByRole('slider', { name: /Keep reads with expected errors/ }).focus();
  await page.keyboard.press('Home');
  await expect(page.getByText('No consensus is available', { exact: false })).toBeVisible();
});

test('repertoire changes, bulk pairing, and project feedback are functional', async ({ page }) => {
  await openLab(page, 'repertoire');
  const entropy = () =>
    page.locator('.stat').filter({ hasText: 'Shannon H · B' }).locator('strong');
  const before = Number(await entropy().innerText());
  await page.getByRole('button', { name: 'Expand C1', exact: true }).click();
  expect(Number(await entropy().innerText())).toBeLessThan(before);
  await page.getByRole('button', { name: 'Preserve cell identity' }).click();
  await expect(page.getByText('Cell 1', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Pool the chains' }).click();
  await page.getByRole('button', { name: 'Show another possible pairing' }).click();
  await page.screenshot({ path: 'artifacts/repertoire-explorer.png', fullPage: true });
  await page.getByRole('button', { name: 'Empty sample B' }).click();
  await expect(page.locator('p[role="status"]')).toContainText('no observations');
  await openLab(page, 'irepertoire');
  await page.getByRole('button', { name: 'Project 3', exact: true }).click();
  await page.getByRole('radio', { name: /Bulk repertoire sequencing/ }).check();
  await expect(page.getByRole('status')).toContainText('single-cell paired-chain analysis');
  await page.getByRole('radio', { name: /Single-cell paired-chain analysis/ }).check();
  await expect(page.getByRole('heading', { name: 'A strong starting point.' })).toBeVisible();
});

test('all six experiments remain usable at mobile width without page overflow', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.screenshot({ path: 'artifacts/mobile-home.png', fullPage: true });
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await expect(page.getByRole('button', { name: /03.*V\(D\)J recombination/ })).toBeVisible();
  await page.getByRole('button', { name: 'Close navigation', exact: true }).click();
  for (const id of labs) {
    await openLab(page, id);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
  }
  await openLab(page, 'vdj');
  await page.getByLabel('First junction additions').fill('GCA');
  await page.screenshot({ path: 'artifacts/mobile-builder.png', fullPage: true });
});
