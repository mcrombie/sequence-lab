# Sequence Lab for Windows

The desktop edition packages the same React application with Electron. The x64 NSIS installer runs for the current user, adds desktop and Start menu shortcuts, and supplies an uninstaller. All course assets, illustrations, and calculations are bundled. There is no local HTTP server, account, telemetry, runtime API, or automatic updater.

## Build and run

Use Node.js 24 on Windows:

```powershell
npm ci
npm run desktop:start
npm run desktop:build
npm run test:desktop
```

The build writes `release/Sequence-Lab-Setup-1.0.0-x64.exe` and `release/win-unpacked/Sequence Lab.exe`. Keep the entire `win-unpacked` folder together if using that executable directly. Neither generated binaries nor test profiles belong in Git. First-time installation and packaging require internet access to download tools; the installed application does not.

`npm run desktop:icon` converts the existing SVG favicon to PNG and ICO using headless Microsoft Edge. The generated icon is committed, so normal builds do not require Edge.

This initial installer is unsigned. Configure an appropriate Windows code-signing certificate before distributing a release broadly. Installation does not start the app automatically. Build and install a newer version to update it; increment `package.json`'s version for subsequent releases. macOS, Linux, and ARM64 installers have not been built or validated.

## Progress and backups

Progress is local to the desktop application's profile. Browser data is not read automatically. Select **Progress → Export progress** in the old app, choose the resulting JSON file in the new app, and review the preview before selecting **Use this progress**. Import replaces the current saved progress; export it first if you want both copies.

The backup includes checked lessons, marked modules, learning mode, itinerary, resume activity, lesson positions, DNA walkthrough notes and choices, and DNA workbench controls. Other experiments, optional quiz selections, and starred visit questions remain temporary. Files are versioned and limited to 100 KB. Import validates both the envelope and saved values using the existing state validator. Invalid files leave current progress untouched. No file contents execute as code.

Uninstalling keeps app data. Export a backup before moving computers or manually clearing application data. Backups can contain personal notes; they are ordinary local JSON files and are not uploaded anywhere.

## Desktop boundary

The renderer uses a sandbox with Node integration disabled and context isolation enabled. No preload or IPC bridge is exposed. A custom `app://sequence-lab` protocol serves an explicit set of public build assets from the packaged application. Navigation stays in the app; approved HTTPS reference hosts open in the system browser. Unknown external links, webviews, permissions, and renderer network requests are denied. A content security policy restricts scripts to bundled files; inline CSS remains enabled for React's existing style attributes.

Native File, Edit, View, and Help menus provide home/visit navigation, printing, clipboard operations, zoom, fullscreen, and reference access. A single-instance lock brings the existing app forward when its shortcut is opened again.

These choices follow [Electron's security guidance](https://www.electronjs.org/docs/latest/tutorial/security) and its [custom protocol API](https://www.electronjs.org/docs/latest/api/protocol). Keep Electron and packaging dependencies current. The dependency overrides in `package.json` select patched `minimatch`, `semver`, and `tar` releases where the packaging tools constrain older versions; reassess those overrides when upgrading electron-builder.

## Verification

`npm test` checks scientific models, learning state, components, and progress backup validation. `npm run test:e2e` exercises the browser version and checks accessibility. `npm run test:desktop` checks URL and asset handling, then launches the actual packaged executable using [Playwright's Electron support](https://playwright.dev/docs/api/class-electron).

The desktop scenario loads all six experiments offline, checks renderer isolation and sandbox status, exports and restores a backup, rejects a damaged file, checks that native references stay outside the app, generates a print PDF, and relaunches to confirm progress survives. External browser launches and the download save location are intercepted during this test. Screenshots go to ignored `artifacts/`.

Automated checks set `SEQUENCE_LAB_TEST_MODE=1` and use a unique `SEQUENCE_LAB_TEST_PROFILE` under `.run/`. Test windows remain hidden and do not touch the learner's actual profile. `SEQUENCE_LAB_EXECUTABLE` may select an installed executable to run the same checks after installation.
