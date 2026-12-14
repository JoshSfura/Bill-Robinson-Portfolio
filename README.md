# Bill Robinson — Engineering Portfolio

A personal portfolio site for **Bill Robinson**, mechanical engineering student at
Wheaton College (Jackson Hole, Montana). Sleek, dark, near-black design with
Wheaton-compatible navy/orange accents.

---

## What's in the box

```
bill-robinson-portfolio/
├── index.html          ← the whole site
├── css/
│   └── style.css       ← all styling (design tokens at the top)
├── js/
│   └── main.js         ← navigation, scroll effects, image fallbacks
├── assets/             ← put your images here (see list below)
├── README.md
├── LICENSE
└── .nojekyll           ← tells GitHub Pages to serve files as-is
```

**Stack:** plain HTML + CSS + vanilla JavaScript. No build step, no npm, no
frameworks. Unzip it, open `index.html` in a browser, and it works.

---

## Publishing to GitHub Pages

1. Unzip this folder somewhere.
2. Create a new repository on GitHub (e.g. `bill-robinson-portfolio`).
3. On the repo page: **Add file → Upload files**, then drag in *everything*
   from inside the unzipped folder — including the `css/`, `js/` and `assets/`
   folders. Commit.
4. Go to **Settings → Pages**.
5. Under *Build and deployment*, set **Source = Deploy from a branch**,
   **Branch = `main`**, **Folder = `/ (root)`**. Save.
6. Wait a minute or two. Your site appears at
   `https://<your-username>.github.io/<repo-name>/`.

### Alternative: GitHub Desktop
1. Open GitHub Desktop → **File → Add local repository** → pick the unzipped folder.
2. **Publish repository** → uncheck *Keep this code private* if you want it public.
3. Then follow steps 4–6 above for Pages.

### Alternative: command line
```bash
cd bill-robinson-portfolio
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```
Then enable Pages (steps 4–6 above).

---

## Your images — exact filenames

The site already points at these paths. Drop your photos into the `assets/`
folder with **these exact names** and they'll appear automatically. Any file
that isn't there yet shows a labelled placeholder instead of a broken image,
so the site never looks unfinished while you're gathering photos.

| Filename | What it should be | Notes |
|---|---|---|
| `assets/hero-mountains.jpg` | **Top banner** — wide mountain shot (Tetons, etc.) | Landscape, ideally **2000 × 1200 px** or larger. It's darkened by an overlay and cropped to fill, so make sure the sky/peaks read well. |
| `assets/headshot.jpg` | **Headshot** for the intro card | Portrait orientation, roughly **4:5** (e.g. 800 × 1000 px). Head-and-shoulders, decent light. |
| `assets/project-glowforge.jpg` | Main photo for the **Glowforge** project | Landscape, ~**1200 × 900 px**. The finished cut assembly is the best choice. |
| `assets/project-beambreak.jpg` | Main photo for the **3D print / beam-break** project | Landscape, ~**1200 × 900 px**. The printed housing mounted on the rig. |
| `assets/gallery-glowforge-1.jpg` | Glowforge detail shot | Cut layout / sheet nesting |
| `assets/gallery-glowforge-2.jpg` | Glowforge detail shot | Assembled result |
| `assets/gallery-beam-1.jpg` | Beam-break detail shot | CAD model render |
| `assets/gallery-beam-2.jpg` | Beam-break detail shot | Print in progress |
| `assets/gallery-beam-3.jpg` | Beam-break detail shot | Sensor mounted & wired |
| `assets/Bill-Robinson-Resume.pdf` | **Resume PDF** | This exact filename. Export from Word as PDF, one page. |

**Formats:** `.jpg` for photos, `.png` for screenshots/renders. Keep each file
under about 1 MB if you can — resize before uploading.

---

## Things to swap out before you publish

Search `index.html` for these and replace them:

| Placeholder | Where | Replace with |
|---|---|---|
| `bill.robinson@example.com` | Contact section + "Contact Me" button (appears 3×) | Your real email |
| `https://www.linkedin.com/in/billrobinson` | LinkedIn button + contact list (2×) | Your real LinkedIn URL |
| `'28` / `2028` | Hero eyebrow, intro card, about timeline | Your actual graduation year |
| Wheaton College | Throughout | Only change if it's wrong |

The copyright year in the footer updates itself.

---

## Design notes

- **Palette** — near-black canvas (`#0a0b0d`) with graphite panels, off-white
  text, and two accents drawn from Wheaton's colours used sparingly: a warm
  orange (`#e8821f`) for highlights and a deep navy (`#1b3a6b`) for the LinkedIn
  elements. The dark base keeps it distinct from a lighter Wheaton-branded site.
- **Type** — Inter for everything, JetBrains Mono for labels and metadata
  (the small uppercase tags, kickers, spec labels). Both load from Google Fonts,
  so the site needs an internet connection for the exact typefaces; it falls
  back to system fonts offline.
- **Sections** — Intro (with elevator pitch + headshot card), About, Projects,
  Resume (with the four-revision history), LinkedIn (with resume correlation),
  Contact.
- **Motion** — sections fade upward as they scroll into view, the nav gains a
  frosted background once you scroll, and the active section is underlined in
  the menu. All of it respects `prefers-reduced-motion`.
- **Responsive** — three breakpoints (1080 px, 900 px, 620 px). The nav
  collapses to a hamburger below 900 px.

### Tweaking the colours
Every colour is a single variable at the top of `css/style.css`:

```css
:root {
  --accent: #e8821f;   /* orange — buttons, highlights, kickers */
  --navy:   #1b3a6b;   /* navy — LinkedIn elements */
  --bg:     #0a0b0d;   /* page background */
  --ink:    #f2f4f7;   /* headings / bright text */
}
```
Change one and it propagates through the whole site.

---

## License

MIT — see `LICENSE`. Personal portfolio content (name, photos, resume) is
Bill Robinson's.
