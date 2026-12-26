# WESTERIA Website — Visual update V3

Static multi-page website for WESTERIA, designed for GitHub + Cloudflare Pages.

## Files
- `index.html` — Presentation
- `houses.html` — Houses & Kingdoms
- `factions.html` — Factions
- `map.html` — World Map
- `guide.html` — Player Guide
- `css/style.css` — Shared design
- `js/main.js` — Navigation and small interactions

## Publish / update
1. Extract this ZIP on your computer.
2. Open the GitHub repository connected to Cloudflare Pages.
3. Upload the CONTENTS of this folder (not the ZIP itself) to the repository root.
4. Commit the changes to the production branch (`principal` in the current repository).
5. Cloudflare Pages will deploy the update automatically.

No build command is required. The site is plain HTML, CSS and JavaScript.

## Before launch: two items to finish
1. **BlueMap:** in `map.html`, replace the placeholder section with the public BlueMap iframe once the server's BlueMap URL is available.
2. **Player Guide:** confirm the final in-game command list and any current claim prices/limits before publishing exact values.

## Automatic translation
The site uses the GTranslate dropdown widget with English as the source language and French, Spanish, German, Italian, Portuguese, Dutch and Polish as selectable languages. It is an external service and requires an internet connection.
The WESTERIA brand is marked with `translate="no"` and `notranslate` so it should remain unchanged by automatic translation. Check all translated pages after deployment.

## Server address
Currently configured as `node3.northhost.fr:26400` (Minecraft Java Edition).

## WESTERIA visual identity
The current visual direction uses:
- Obsidian: #17191C
- Stone: #292D32
- Antique gold: #B69A68
- Ivory: #E5D8BD
- Burgundy: #6D3035

The supplied WESTERIA crest is used in the header/footer. The Minecraft-style crest artwork is used as the home-page hero visual. Both assets are in `images/`.


## Visual update V3 — supplied artwork
The supplied Minecraft-style artwork is installed in `images/`:
- `home-hero.webp` — homepage hero background (acceuil1)
- `home-world-preview.webp` — lower homepage landscape (acceuil2)
- `houses-kingdoms-banner.webp` — Houses & Kingdoms banner
- `factions-banner.webp` — Factions banner
- `world-map-banner.webp` — World Map banner
- `player-guide-banner.webp` — Player Guide banner
- `faction-crows.webp` — Crows emblem
- `faction-faceless-men.webp` — Faceless Men emblem
- `faction-merchants.webp` — Merchants emblem

The existing five-page navigation and page content have been retained. Shared CSS has been updated to a warmer gold, burgundy, ivory and obsidian palette. Images use `cover` for landscape banners and `contain` for faction crests to prevent distortion.

All visible occurrences of the WESTERIA brand in page content are marked as non-translatable for the GTranslate widget.


## V4 correction
This package explicitly forces the supplied artwork on every requested page:
- Homepage hero: `home-hero.webp`
- Homepage lower-left image: `home-world-preview.webp`
- Houses & Kingdoms hero: `houses-kingdoms-banner.webp`
- Factions hero: `factions-banner.webp`
- World Map hero: `world-map-banner.webp`
- Player Guide hero: `player-guide-banner.webp`

The faction crests use `object-fit: contain` with controlled maximum dimensions so their complete artwork remains visible. HTML references `style.css?v=4` to invalidate the previous cached stylesheet.

IMPORTANT: Upload the CONTENTS of the `westeria-website` folder to the same GitHub Pages/Cloudflare Pages publish root as the current `index.html`. Do not upload the enclosing `westeria-website` folder as a nested directory.


## V5 — Typography and color refinement
- Increased heading/navigation font weight for a stronger medieval/royal identity.
- Improved paragraph contrast and readability.
- Shifted the palette toward warmer obsidian, richer burgundy, brighter antique gold and ivory.
- Preserved the V4 artwork placement, page structure and image sizing.
- Stylesheet cache version updated to `v=5`.


## V6 — Typographie, superposition et animations
- Titres uniformisés : texte principal en gras, mots en emphase en gras italique.
- Correction de l'ordre des calques : les dégradés des bannières restent derrière les textes.
- Ajout de révélations discrètes au défilement sur Présentation, Houses & Kingdoms et Factions.
- Aucune animation ajoutée à World Map ou Player Guide.
- Respect de la préférence système « réduire les animations ».
- Cache CSS/JS actualisé en version `v=6`.


## V7 — Nettoyage des repères et animations
- Suppression des préfixes éditoriaux « 01 / », « 02 / », « 03 / » des titres de section.
- Animations d'apparition au défilement étendues aux contenus de Houses & Kingdoms et Factions.
- Apparition légèrement décalée des cartes de rôles et des panneaux de factions.
- World Map et Player Guide restent sans animation.
- Cache CSS/JS actualisé en version `v=7`.


WORLD MAP (v8)
The World Map page embeds the public BlueMap endpoint at https://map.westeria.live/ inside the existing responsive map frame. The map is served through the Cloudflare Worker westeria-bluemap-proxy. Do not replace this iframe URL unless the public map endpoint changes.
