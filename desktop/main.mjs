import { app, BrowserWindow, dialog, Menu, protocol, session, shell } from 'electron';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import {
  appUrl,
  contentSecurityPolicy,
  isAppPage,
  isReferenceUrl,
  resolveAppAsset,
} from './policy.mjs';

app.setName('Sequence Lab');
app.setAppUserModelId('com.mcrombie.sequencelab');

// Automated checks use a separate profile and never show a window or touch real progress.
const testing = process.env.SEQUENCE_LAB_TEST_MODE === '1';
if (testing && process.env.SEQUENCE_LAB_TEST_PROFILE) {
  app.setPath('userData', path.resolve(process.env.SEQUENCE_LAB_TEST_PROFILE));
}

protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } },
]);

let mainWindow;
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

async function openReference(url) {
  if (!isReferenceUrl(url)) return;
  try {
    await shell.openExternal(url);
  } catch {
    if (!testing && mainWindow) {
      await dialog.showMessageBox(mainWindow, {
        type: 'info',
        message: 'The reference could not be opened.',
        detail: 'Check that a default web browser is available, then try again.',
      });
    }
  }
}

function goTo(route = '') {
  if (mainWindow && !mainWindow.isDestroyed()) {
    void mainWindow.loadURL(`${appUrl}#/${route}`);
  }
}

function createMenu() {
  Menu.setApplicationMenu(
    Menu.buildFromTemplate([
      {
        label: '&File',
        submenu: [
          { label: 'Home', accelerator: 'Alt+Home', click: () => goTo() },
          { label: 'Visit guide', click: () => goTo('visit') },
          { type: 'separator' },
          {
            label: 'Print current page…',
            accelerator: 'CmdOrCtrl+P',
            click: () => mainWindow?.webContents.print({ printBackground: true }),
          },
          { type: 'separator' },
          { role: 'quit' },
        ],
      },
      {
        label: '&Edit',
        submenu: [
          { role: 'undo' },
          { role: 'redo' },
          { type: 'separator' },
          { role: 'cut' },
          { role: 'copy' },
          { role: 'paste' },
          { role: 'selectAll' },
        ],
      },
      {
        label: '&View',
        submenu: [
          { role: 'reload' },
          { type: 'separator' },
          { role: 'resetZoom' },
          { role: 'zoomIn' },
          { role: 'zoomOut' },
          { type: 'separator' },
          { role: 'togglefullscreen' },
          ...(!app.isPackaged ? [{ role: 'toggleDevTools' }] : []),
        ],
      },
      {
        label: '&Help',
        submenu: [
          { label: 'Reference shelf', click: () => goTo('sources') },
          {
            label: 'Project on GitHub',
            click: () => void openReference('https://github.com/mcrombie/sequence-lab'),
          },
          { type: 'separator' },
          {
            label: 'About Sequence Lab',
            click: () =>
              void dialog.showMessageBox(mainWindow, {
                type: 'info',
                title: 'About Sequence Lab',
                message: `Sequence Lab ${app.getVersion()}`,
                detail:
                  'From DNA to the Immune Repertoire\n\nAn independent educational field guide. Lessons and experiments work offline. External references open in your web browser.\n\nProgress stays on this computer. Use Progress in the top bar to save or restore a backup.',
              }),
          },
        ],
      },
    ]),
  );
}

async function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1360,
    height: 920,
    minWidth: 820,
    minHeight: 620,
    show: false,
    title: 'Sequence Lab',
    backgroundColor: '#f6f5ef',
    icon: path.join(app.getAppPath(), 'desktop', 'assets', 'icon.ico'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true,
      webviewTag: false,
      spellcheck: false,
    },
  });
  const contents = mainWindow.webContents;
  contents.setWindowOpenHandler(({ url }) => {
    void openReference(url);
    return { action: 'deny' };
  });
  contents.on('will-navigate', (event, url) => {
    if (!isAppPage(url)) {
      event.preventDefault();
      void openReference(url);
    }
  });
  contents.on('will-redirect', (event) => event.preventDefault());
  contents.on('will-attach-webview', (event) => event.preventDefault());
  mainWindow.once('ready-to-show', () => {
    if (!testing) mainWindow.show();
  });
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
  await mainWindow.loadURL(appUrl);
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (!mainWindow || testing) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.show();
    mainWindow.focus();
  });
  app
    .whenReady()
    .then(async () => {
      const distDirectory = path.join(app.getAppPath(), 'dist');
      protocol.handle('app', async (request) => {
        const filename = resolveAppAsset(request.url, distDirectory);
        if (!filename || request.method !== 'GET')
          return new Response('Not found', { status: 404 });
        try {
          return new Response(await readFile(filename), {
            headers: {
              'Content-Type': mimeTypes[path.extname(filename)] || 'application/octet-stream',
              'Content-Security-Policy': contentSecurityPolicy,
              'X-Content-Type-Options': 'nosniff',
            },
          });
        } catch {
          return new Response('Not found', { status: 404 });
        }
      });
      session.defaultSession.setPermissionRequestHandler((_contents, _permission, callback) =>
        callback(false),
      );
      session.defaultSession.setPermissionCheckHandler(() => false);
      session.defaultSession.webRequest.onBeforeRequest(
        { urls: ['http://*/*', 'https://*/*', 'ws://*/*', 'wss://*/*'] },
        (_details, callback) => callback({ cancel: true }),
      );
      session.defaultSession.on('will-download', (event, item) => {
        if (!item.getURL().startsWith('blob:app://sequence-lab/')) {
          event.preventDefault();
          return;
        }
        item.setSaveDialogOptions({
          title: 'Save your Sequence Lab progress',
          filters: [{ name: 'Progress backup', extensions: ['json'] }],
        });
      });
      createMenu();
      await createWindow();
    })
    .catch((error) => {
      console.error('Sequence Lab could not start:', error);
      if (!testing)
        dialog.showErrorBox(
          'Sequence Lab could not start',
          'Please reinstall Sequence Lab and try again. Your saved progress will be kept.',
        );
      app.quit();
    });
  app.on('window-all-closed', () => app.quit());
}
