# Evan Peterman — Creative Portfolio

A personal site for showcasing creative projects: **Aiyoria** (book + worldbuilding), **Art** (pixel + physical), and **New Game** (placeholder).

Built with plain HTML, CSS, and vanilla JavaScript — no build step, no framework. Designed to deploy easily to GitHub Pages.

---

## File Structure

```
EvanWebsite/
├── index.html              Landing page
├── aiyoria.html            Book: worldbuilding + art tabs
├── art.html                Gallery with filter chips + lightbox
├── new-game.html           Coming soon page
├── css/
│   └── styles.css          All styles (uses CSS custom properties)
├── js/
│   └── main.js             Nav, tabs, JSON loaders, lightbox
├── assets/
│   ├── images/
│   │   ├── art/            Drop art images here
│   │   └── aiyoria/        Drop book illustrations here
│   └── icons/
├── content/
│   ├── aiyoria-entries.json   Worldbuilding entries (drives aiyoria.html)
│   └── art-pieces.json        Art gallery items (drives art.html)
└── README.md
```

---

## Running Locally

Because the JSON files are loaded via `fetch()`, opening `index.html` directly with `file://` will fail on the Aiyoria and Art pages (browsers block `fetch` from `file://`). The home page and New Game page will work either way.

**Recommended — run a tiny local server.** Pick whichever you have:

```bash
# Python 3
python -m http.server 8000

# Node (npx, no install)
npx serve .

# VS Code
# Install the "Live Server" extension and click "Go Live"
```

Then visit `http://localhost:8000`.

---

## Adding Content

### Add a new art piece

Edit `content/art-pieces.json` and append a new object:

```json
{
  "title": "Piece Title",
  "category": "pixel",                 // "pixel" or "physical"
  "medium": "Pixel Art",                // free text shown as a tag
  "description": "Short description.",
  "image": "assets/images/art/my-piece.png",
  "alt": "Description of the image for screen readers",
  "year": 2026
}
```

Drop the image file into `assets/images/art/`. Leave `image` as `""` if you want a placeholder block to render instead.

### Add a new Aiyoria entry

Edit `content/aiyoria-entries.json` and append:

```json
{
  "title": "Entry Title",
  "category": "Location",        // free text — appears as a small tag
  "body": "Paragraph one.\n\nParagraph two."
}
```

Use `\n\n` between paragraphs.

### Edit text on the pages

Each HTML page has `<!-- TODO -->` comments marking placeholder text:

- **`index.html`** — hero tagline, About paragraph
- **`aiyoria.html`** — subtitle under the title
- **`new-game.html`** — game pitch + devlog placeholder
- All footers — `Contact` / `Social` link placeholders

---

## Design System

Colors live in `css/styles.css` under `:root`:

| Variable | Value | Use |
|---|---|---|
| `--color-bg` | `#000000` | Page background |
| `--color-primary` | `#FFC90E` | Accents, links, hover (sparingly) |
| `--color-text` | `#F0F0F0` | Body text |
| `--color-accent` | `#A11A58` | Tag highlights, secondary accents |

Fonts: **Cormorant Garamond** (headings) + **Inter** (body), loaded from Google Fonts.

Breakpoints: ~768px (tablet) and ~480px (phone).

---

## Deploying to GitHub Pages

1. Push the repo to GitHub.
2. In the repo settings → Pages, set source to your default branch (`main`) and folder to `/ (root)`.
3. Done — your site will be at `https://<username>.github.io/<repo-name>/`.

No build step needed.
