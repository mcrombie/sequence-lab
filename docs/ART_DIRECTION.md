# Sequence Lab art direction

The visual language is a contemporary scientific atlas: warm paper, deep teal display panels, translucent color, restrained highlights, and precise labels. Illustrations should invite a closer look while keeping the biological relationships easy to read.

## Visual conventions

- Teal and violet distinguish the two illustrated DNA backbones. End labels show opposite directions; paired rungs always use A–T or C–G.
- Bases carry both letters and color: A is amber, T is coral, C is teal, G is violet, and RNA's U is blue. These are teaching conventions, not the physical colors of molecules. The sequence tiles, codons, hero key, and illustrative sequencing reads share this palette.
- Amino acids are labeled and numbered beads. Their arrangement shows order, not a predicted fold. An edit uses an outline and explanatory text in addition to color.
- The cell plate uses a numbered key for the boundary, nucleus with enlarged DNA, and surface receptor. Selecting a key changes visual emphasis and the caption; it does not simulate a biological event. The selected illustration detail is temporary; the lesson position and experiment state remain saved.
- Module plates are decorative topic illustrations. Repertoire bar heights in a card are illustrative; the actual experiment charts still use computed data.
- Shadows, membrane shading, and chromatin details are schematic. The artwork is not a micrograph, an atomic model, or an illustration of a particular measured specimen. The company module illustrates a research workflow, not an actual company facility.

## Implementation

`src/components/art/ScientificArt.tsx` contains the projected helix, cell glyph, and six module plates. SVG gradient identifiers are unique per instance. `CellAtlas.tsx` contains the selectable cell plate. `src/styles/art.css` supplies the shared palette and surface treatments. There are no raster downloads, external fonts, or additional packages.

Annotations use ordinary keyboard-operable buttons, visible selection, and text alternatives. Decorative module artwork is hidden from assistive technology. Hover movement respects reduced-motion preferences; there is no continuous animation. The home-page illustration remains visible on phones.
