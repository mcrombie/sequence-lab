import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { appUrl, isAppPage, isReferenceUrl, resolveAppAsset } from './policy.mjs';

test('only bundled public assets can be requested', () => {
  const root = path.resolve('dist');
  assert.equal(resolveAppAsset(appUrl, root), path.join(root, 'index.html'));
  assert.equal(
    resolveAppAsset('app://sequence-lab/assets/index-Ab_12.js', root),
    path.join(root, 'assets', 'index-Ab_12.js'),
  );
  for (const url of [
    'file:///C:/Windows/win.ini',
    'app://different/index.html',
    'app://sequence-lab/../package.json',
    'app://sequence-lab/assets/%2e%2e%2fpackage.json',
    'app://sequence-lab/assets/..%5cpackage.json',
    'app://sequence-lab/assets/index.js:stream',
    'app://user@sequence-lab/index.html',
    'app://sequence-lab:123/index.html',
  ])
    assert.equal(resolveAppAsset(url, root), null, url);
  assert.equal(isAppPage(`${appUrl}#/module/dna/learn`), true);
  assert.equal(isAppPage('app://sequence-lab/assets/index.js'), false);
});

test('all current reference links are allowed, while unknown hosts and protocols are rejected', async () => {
  const sources = await readFile(new URL('../src/content/sources.ts', import.meta.url), 'utf8');
  for (const [, url] of sources.matchAll(/url: '([^']+)'/g))
    assert.equal(isReferenceUrl(url), true, url);
  assert.equal(isReferenceUrl('https://github.com/mcrombie/sequence-lab'), true);
  for (const url of [
    'javascript:alert(1)',
    'file:///C:/Windows/win.ini',
    'http://irepertoire.com/',
    'https://irepertoire.com.evil.example/',
    'https://irepertoire.com@evil.example/',
    'https://user@irepertoire.com/',
    'https://irepertoire.com:1234/',
    'https://github.com/mcrombie/sequence-lab-other',
    'https://unknown.example/',
  ])
    assert.equal(isReferenceUrl(url), false, url);
});
