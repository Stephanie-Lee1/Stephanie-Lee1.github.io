# Engineering Design Portfolio Template

A clean, fast, no-build portfolio site for engineers. It covers three things:

1. **About & interests**: who you are and what you want to work on
2. **Projects**: filterable cards with role, results, tools, and links
3. **Professional experience**: timeline, education, and skills

Plain HTML/CSS/JS. No frameworks, no npm, no build step. Light/dark mode, mobile friendly, print friendly, keyboard accessible.

## Quick start (about 5 minutes)

1. Click **Use this template**, then **Create a new repository**.
   Name it `your-username.github.io` for a root site, or anything else for a project site.
2. Open `js/content.js` and replace the placeholder text with your own. **This is the only file you need to edit.**
3. Add images to `assets/` and point to them in `content.js` (e.g. `image: "assets/robot-arm.jpg"`).
   Add your résumé as `assets/resume.pdf`.
4. Publish: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
   Your site will be live at `https://your-username.github.io/` (or `/repo-name/`) in about a minute.

## Preview locally

Just open `index.html` in a browser. Or, for a live server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Project structure

```
├── index.html          page structure (rarely needs editing)
├── css/styles.css      look and feel; colors are CSS variables at the top
├── js/content.js       ← YOUR CONTENT LIVES HERE
├── js/main.js          renders content.js into the page
├── assets/             images, résumé PDF
└── .nojekyll           tells GitHub Pages to serve files as-is
```

## Customizing

- **Colors:** change `--accent` (and the dark-mode equivalent) at the top of `css/styles.css`.
- **Sections:** delete a `<section>` in `index.html` and its nav link to remove it. Remove the matching data from `content.js` too.
- **Project filters:** are generated from each project's `tags`. Use consistent tag names.
- **Project images:** 16:9 works best (e.g. 1280×720). Leave `image: ""` for a neutral placeholder.
- **No résumé yet?** Set `resume: ""` and the button disappears.

## Tips for a strong engineering portfolio

- Lead with your best 3–5 projects, not everything you've done.
- For each project, state the **problem, your role, and a measurable result**.
- Link to deeper material: a report, CAD files, a repo, or a short demo video.
- Show process: sketches, test data, and failed iterations make your work credible.
- Check that you have permission to publish any employer or lab work.

## License

MIT. See `LICENSE`. Use it, change it, and make it yours.
