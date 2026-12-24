# Sequence Lab: From DNA to the Immune Repertoire

An independent, interactive biology field guide built for a beginner preparing to visit iRepertoire. Start with a six-step coached DNA walkthrough, then explore 28 short lessons, six working experiments, optional comprehension questions, a searchable glossary, and a printable visit guide.

All sequences, counts, molecule pools, and gene-segment libraries used in the experiments are synthetic. No account, paid API, database, or scientific service is required. This project is not affiliated with or endorsed by iRepertoire.

## Windows desktop app

Open **Sequence Lab** from the desktop or Start menu. The installed app includes its own runtime: no terminal, Node.js installation, or local server is needed. All lessons and experiments work offline; reference links open in your usual web browser.

To install on another Windows 10/11 x64 computer, run `release/Sequence-Lab-Setup-1.0.0-x64.exe`. The installer creates shortcuts for the current Windows user. This personal build is unsigned; wider distribution should use a signed installer. Rebuild the installer when the source changes—the installed app does not update automatically.

**Bring existing progress with you:** in the browser app, select **Progress → Export progress**. Open the desktop app, select **Progress**, choose the exported file, review it, then select **Use this progress**. Browser and desktop progress are separate until you transfer them. Backups include your personal DNA notes, so keep them somewhere appropriate.

Developer commands:

```powershell
npm ci
npm run desktop:start
npm run desktop:build
npm run test:desktop
```

`desktop:start` builds and opens the desktop app. `desktop:build` creates the Windows x64 installer and the unpacked app in ignored `release/`. `test:desktop` checks the packaged app, so build it first. See [desktop implementation and release notes](docs/DESKTOP.md) for packaging, data locations, and verification details.

## Run in a browser

Use Node.js 24 LTS and npm. Development and verification used Node 24.15.0 on Windows.

On this Windows computer, you can also double-click **Start-Sequence-Lab.cmd**. It installs missing dependencies, starts the local server, and opens the app in your browser.

```powershell
cd C:\Users\Michael\Programs\typescript\sequence-lab
npm ci
npm run dev
```

Open the localhost address printed by Vite, normally **http://127.0.0.1:5173**. Dependencies are already installed in the delivered workspace, so `npm run dev` is enough there. Keep the terminal running; Ctrl+C stops the server.

For a production build:

```powershell
npm run build
npm run preview
```

The preview normally uses **http://127.0.0.1:4173**. Serve the generated `dist` directory over HTTP; do not double-click `dist/index.html`. Hash-based navigation supports direct lesson links and browser Back/Forward without server-side route configuration. The default build expects deployment at the origin root.

After installation, the app runs locally without network access. Only external reference links need the internet. Fonts, diagrams, data, and calculations are local; there are no analytics or runtime API calls.

## How to learn

- **Begin with DNA:** Module 1 opens **Guided walkthrough**. Follow a small example through a cell overview, DNA letters, RNA, an amino-acid chain, a prediction and edit, and a personal recap. Each step introduces one action. Tap an underlined term for an inline definition; Escape closes it while its button is focused. Predictions and questions are optional.
- **Pause and return:** choose **Pause here**, then **Continue your journey** on the home page to return to the exact activity. The DNA walkthrough remembers revealed results, predictions, edits, your explanation, and your confidence selection. **Finish for now** records walkthrough completion; it does not mark the entire DNA module complete.
- **A little each day:** take the guided route at your own pace. DNA's **Open workbench** tab exposes all its controls. The original DNA lessons are under **More context and sources → Read the full DNA lessons**. Modules 2–6 retain their lessons, experiments, and optional reviews. Lesson positions are remembered across all modules.
- **30-minute orientation:** this remains a suggested overview, not a mastery target. It begins with the new DNA walkthrough; later modules highlight summaries before their experiments. All steps and modules remain open, and you can stop whenever you like.
- **Free exploration:** open any experiment immediately. Switch back to its lesson whenever a concept needs context.
- **Glossary:** available from the top bar everywhere. Search by term or definition; Escape closes it.
- **Prepare for your visit:** read the company summary and workflow, star conversation questions, and use **Print visit guide**. The full-course review is optional.

Lesson checkmarks, user-marked module completion, mode, itinerary, exact resume activity, lesson positions, DNA walkthrough state, and all DNA workbench controls are saved locally under `sequence-lab.progress.v1`. Existing saved progress is retained when new fields are added. Values are validated on restore. Each browser origin and the desktop app have separate progress; use **Progress** to transfer a backup. Other experiments, module quiz choices, and starred visit questions still reset when their views are left. If storage is blocked, the app keeps working and tells you that progress is session-only; export a backup before closing. Personal walkthrough notes are not sent to a server.

## What works

| Module                  | Experiment             | What to try                                                                                                                                                                                               |
| ----------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The language of life    | DNA Workbench          | Edit coding DNA, compare the antiparallel strand and reverse complement, transcribe, change reading frames, translate codons, and introduce substitutions or short indels. Explore a replication outcome. |
| An army of individuals  | Immune Population      | Select a hypothetical target, vary presentation and activation signals, and follow selection, expansion, contraction, and a conceptual memory response.                                                   |
| The genetic lottery     | Receptor Builder       | Choose among seven chain categories, assemble VJ or VDJ fragments, trim ends, add bases at joins, and inspect translation and an illustrative junction window.                                            |
| From sample to sequence | Sequencing Pipeline    | Generate reads from 12 tagged molecules, vary depth/error/bias, inspect FASTA or FASTQ, filter by expected errors, group UMIs, compare consensuses, and align arbitrary short DNA sequences.              |
| Read the repertoire     | Repertoire Explorer    | Edit clone counts, compare two samples, inspect Shannon entropy and clonality, sample reads reproducibly, explore V/J usage and length distributions, and demonstrate lost bulk chain pairing.            |
| Inside iRepertoire      | A Researcher's Project | Match five hypothetical research questions to bulk, single-cell, BCR lineage, or calibrated gDNA approaches, with feedback about what the evidence supports.                                              |

The company lessons distinguish arm-PCR, dam-PCR, RepSeq, RepSeq+, RepSeq IQ, and iPair using official public materials. The reference shelf records links and access dates; company performance claims are kept distinct from established biological mechanisms.

## Scientific boundaries

The purpose is to learn what scientists measure and how to interpret it, not to analyze real specimens.

- **DNA:** the workbench accepts a short, already spliced coding fragment, uses the standard nuclear genetic code, and translates the selected frame to its first stop. It does not find authentic initiation sites, model regulatory sequences or RNA processing, or predict protein folding or function.
- **Immunity:** target compatibility and cell-growth rules are assigned. They are not predictions from receptor sequence, and the simulated counts have no biological timescale.
- **Recombination:** fragment names and sequences are invented. Assembly shows a simplified coding outcome and omits RAG mechanics, recombination signals, P additions, developmental selection, and most of the receptor. Only one D is represented, including for TCR δ. Frame and stop checks do not establish functional productivity.
- **CDR3:** the builder highlights an illustrative anchor-inclusive junction neighborhood. Repertoire example peptides also include the conserved C/F anchors. AIRR's IMGT-style CDR3 excludes those anchors; both lengths are labeled where relevant. These are not authentic biological annotations.
- **Sequencing:** amplification is a weighted-sampling proxy, reads are short full fragments, errors are substitutions, and Q scores are deliberately imperfect illustrative confidence values. UMIs are unique and error-free. Real UMI collisions, UMI errors, adapters, paired-end merging, and production annotation are omitted.
- **Assignment:** the closest complete synthetic reference supplies V/D/J example labels. This is not independent germline segment assignment or a reconstruction of an iRepertoire pipeline.
- **Repertoires:** eight predeclared single-chain clones are used. Known synthetic cell counts and sampled read counts are explicitly distinguished. Diversity estimates describe the observed distribution; they do not assess health, prove absolute cell expansion, establish antigen specificity, or recover an entire person's repertoire.
- **Company material:** reviewed 2026-12-21. Product names, availability, and specifications can change. The older iRweb educational page and current navigation naming Intellimune are explicitly distinguished. No unpublished proprietary method or independent verification of company performance claims is asserted.

There is no clinical validation or individual medical diagnosis. See [scientific model notes](docs/SCIENTIFIC_MODELS.md) for calculation and annotation conventions.

## Verification

```powershell
npm test
npm run build
npm run test:e2e
```

- **44 unit and component tests:** sequence calculations, mutations, receptor assembly, repertoire statistics, sequencing models, progress migration, exact resume, DNA workbench persistence, inline definitions, optional questions, storage failure recovery, and backup validation.
- **Nine browser scenarios:** all six experiments, the complete coached DNA journey, saved notes and edits across reloads, glossary keyboard dismissal, visit review, progress export/import, and mobile layouts at 390 pixels. Tests use the production build and installed Microsoft Edge, in a separate headless profile on port 4187.
- **Accessibility:** automated WCAG A/AA checks of eleven primary screens and all six mobile walkthrough steps after interaction, plus semantic controls, visible focus, keyboard operation, and text alternatives. Automated checks are not a substitute for an independent accessibility evaluation.
- Browser artifacts are written to ignored `artifacts/` and `test-results/` folders. `artifacts/accessibility.json` records the audit results; PNG files show desktop and mobile screens.

`npm run test:e2e` expects Microsoft Edge. On another operating system, install a Playwright browser and change `channel: 'msedge'` in `playwright.config.ts` to your installed browser, or omit the channel to use Playwright Chromium. Browser tests require permission to start local processes. Vitest uses worker threads to avoid unnecessary process-fork restrictions.

## Project layout

The illustrations follow a scientific-atlas style: a shaded DNA helix, six module plates, and an interactive cell diagram with keyboard-operable annotations. Consistent nucleotide colors connect the helix to the walkthrough's letter and codon views. The artwork is original, responsive SVG and CSS, with no external image requests. Diagrams show simplified relationships rather than atomic structures or microscopy. See [art direction](docs/ART_DIRECTION.md) for the palette and visual conventions.

```text
src/
  content/       Lessons, questions, glossary, research briefs, and source registry
  science/       Pure calculations and deterministic synthetic models
  experiments/   Six interactive lab views
  learning/      Coached DNA walkthrough, state validation, and example calculations
  components/    Original diagrams, shared UI, glossary, and visit guide
  styles/        Experiment styles and readability refinements
  App.tsx        Navigation and guided learning experience
  state.ts       Validated local progress and route parsing
e2e/             Production-browser and accessibility checks
docs/            Scientific model conventions
```

React, TypeScript, Vite, plain CSS, original SVG illustrations, and Lucide icons. Core scientific functions are separate from the interface so their assumptions can be inspected and tested. Dependency versions are locked in `package-lock.json`. The application is self-contained and does not need a backend.
