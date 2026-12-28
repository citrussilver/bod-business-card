# bod-business-card

Design-to-code practice for the [Bigs On Dev Business Card](https://bigsondev.com/projects/business-card-project/) project.

## Pages

| Page | Description |
|------|-------------|
| `index.html` | Business card landing page |
| `works.html` | Original works slider (code background + wave) |
| `works_v3.html` | Earlier works carousel — Bread Byte–inspired split layout |
| `works_v4.html` | Current works page — expanding colour panels |

## works_v4 panels

One full-height panel per project; click a name (or use ← →) to open it. Panels stack at 900px wide and below.

- **Projects:** edit the `projects` list in `js/works_v4.js`. Panel widths adjust to the number of projects.
- **Page titles:** edit the `titles` list in `works_v4.html`. One is picked at random on each load.
- **Sizing:** uses container units (`cqw`, `cqh`), so the layout follows the space available.

## works_v3 carousel

Split-screen portfolio carousel: text slides on the left, a fixed 3-tile image mosaic on the right. The mosaic boxes stay put; each tile slides its own image strip in sync with the text.

See **[works_v3_carousel.md](./works_v3_carousel.md)** for the full breakdown (HTML structure, CSS grid, JS tracks).

```bash
python3 -m http.server 8000
# → http://localhost:8000/works_v3.html
```

## Stack

Plain HTML, CSS, and JavaScript — no framework or build step.
