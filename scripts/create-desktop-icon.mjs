// One-time format conversion of the existing logo. The generated icon is committed.
import { chromium } from '@playwright/test';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const svg = await readFile(new URL('../public/favicon.svg', import.meta.url), 'utf8');
const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: 256, height: 256 },
    deviceScaleFactor: 1,
  });
  await page.setContent(
    `<style>html,body{margin:0;background:transparent}svg{width:256px;height:256px;display:block}</style>${svg}`,
  );
  const png = await page.screenshot({ omitBackground: true });
  // An ICO file may contain a PNG-compressed 256 x 256 image.
  const header = Buffer.alloc(22);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(22, 18);
  const directory = new URL('../desktop/assets/', import.meta.url);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('icon.ico', directory), Buffer.concat([header, png]));
  await writeFile(new URL('icon.png', directory), png);
} finally {
  await browser.close();
}
