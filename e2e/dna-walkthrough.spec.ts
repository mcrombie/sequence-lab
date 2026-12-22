import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('coached DNA journey explains outcomes and resumes the exact saved activity', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await page.getByRole('button', { name: 'Begin your journey' }).click();
  await expect(page.getByRole('heading', { name: 'Start with a question.' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Nucleus & DNA/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.getByRole('button', { name: /Surface receptor/ }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: /Surface receptor/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(page.locator('.atlas-explanation')).toContainText(
    'simplified receptor at the cell surface',
  );
  await page.screenshot({ path: 'artifacts/dna-guide-intro.png', fullPage: true });
  await page.getByRole('button', { name: 'Next: DNA letters' }).click();
  await expect(
    page.getByRole('heading', { name: 'Four letters, in a particular order.' }),
  ).toBeFocused();
  await page.getByRole('button', { name: 'Define DNA', exact: true }).click();
  await expect(
    page.getByText('A molecule that stores genetic information', { exact: false }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Define DNA', exact: true })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
  await page.getByRole('button', { name: 'Inspect one letter' }).click();
  await expect(page.locator('.guide-feedback')).toContainText('position 6');
  await page.getByRole('button', { name: 'Next: An RNA message' }).click();
  await page.getByRole('button', { name: 'Make the RNA message' }).click();
  await expect(page.getByRole('img', { name: /^RNA message:/ })).toHaveAttribute(
    'aria-label',
    /A U G G A A U C U U A A/,
  );
  await page.getByRole('button', { name: 'Next: A short chain' }).click();
  await page.getByRole('button', { name: 'Read the RNA in threes' }).click();
  await expect(page.locator('.guide-codons > div')).toHaveCount(4);
  await expect(page.locator('.guide-chain > li')).toHaveCount(3);
  await page.getByRole('button', { name: 'Next: One small change' }).click();
  await page.getByRole('radio', { name: 'The chain will change' }).check();
  await page.getByRole('button', { name: 'Change A to G' }).click();
  await expect(page.locator('.guide-feedback')).toContainText(
    'The DNA changed. The chain stayed the same.',
  );
  await page.getByRole('button', { name: 'Try A to C instead' }).click();
  await expect(page.getByText('The A at position 6 is now C.', { exact: false })).toBeVisible();
  await expect(page.locator('.guide-feedback')).toContainText('1 building block changed');
  await page.screenshot({ path: 'artifacts/dna-guide-comparison.png', fullPage: true });
  await page.getByRole('button', { name: 'Pause here' }).click();
  await page.reload();
  await page.getByRole('button', { name: 'Continue your journey' }).click();
  await expect(
    page.getByRole('heading', { name: 'What will one changed letter do?' }),
  ).toBeVisible();
  await expect(page.locator('.guide-feedback')).toContainText('1 building block changed');
  await page.getByRole('button', { name: 'Next: Keep the idea' }).click();
  await page.getByRole('radio', { name: 'No, it depends on the change' }).check();
  await page
    .getByRole('textbox', { name: /In my own words/ })
    .fill('Several codons can specify the same amino acid.');
  await page.getByRole('radio', { name: 'I’d like another look' }).check();
  await page.getByRole('button', { name: 'Finish for now' }).click();
  await expect(page.getByText('DNA walkthrough completed', { exact: true })).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: 'Continue your journey' }).click();
  await expect(page.getByRole('textbox', { name: /In my own words/ })).toHaveValue(
    'Several codons can specify the same amino acid.',
  );
  await expect(page.getByRole('radio', { name: 'I’d like another look' })).toBeChecked();
  await page.getByRole('button', { name: 'Open workbench' }).click();
  await page.getByLabel('Coding DNA', { exact: false }).fill('ATGGACTAA');
  await page.getByLabel('Reading frame').selectOption('1');
  await page.reload();
  await expect(page.getByLabel('Coding DNA', { exact: false })).toHaveValue('ATGGACTAA');
  await expect(page.getByLabel('Reading frame')).toHaveValue('1');
  expect(errors).toEqual([]);
});

test('all walkthrough steps fit mobile and pass accessibility checks after interaction', async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/module/dna/learn');
  const steps = page.getByRole('navigation', { name: 'DNA walkthrough steps' }).getByRole('button');
  const report = [];
  for (let index = 0; index < 6; index++) {
    await steps.nth(index).click();
    if (index === 0) {
      await page.getByRole('button', { name: 'Define receptor' }).click();
      await page.getByRole('button', { name: /Cell boundary/ }).click();
      await expect(page.getByRole('button', { name: /Cell boundary/ })).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      await page.screenshot({ path: 'artifacts/cell-atlas-mobile.png', fullPage: true });
    }
    if (index === 1) await page.getByRole('button', { name: 'Inspect one letter' }).click();
    if (index === 2) await page.getByRole('button', { name: 'Make the RNA message' }).click();
    if (index === 3) await page.getByRole('button', { name: 'Read the RNA in threes' }).click();
    if (index === 4) {
      await page.getByRole('button', { name: 'Change A to G' }).click();
      await page.getByRole('button', { name: 'Try A to C instead' }).click();
      await page.screenshot({ path: 'artifacts/dna-guide-mobile.png', fullPage: true });
    }
    if (index === 5) await page.getByRole('radio', { name: 'Yes, always' }).check();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
    const audit = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    report.push({
      step: index + 1,
      violations: audit.violations.map((violation) => ({
        id: violation.id,
        elements: violation.nodes.map((node) => node.target),
      })),
    });
  }
  expect(report.filter((step) => step.violations.length)).toEqual([]);
});
