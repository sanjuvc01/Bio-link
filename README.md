# Sanju VC: personal link-in-bio site

Plain HTML, CSS and JavaScript. No frameworks, no build step, no backend. Works on GitHub Pages.

```
sanju-personal-site/
├── index.html    page structure and SEO tags
├── styles.css    all styling
├── script.js     builds the page from config.js
├── config.js     YOUR name, links, interests, colour (edit this one)
└── assets/
    ├── profile.jpg   your photo
    └── favicon.png   browser tab icon
```

## Replace your profile image
1. Pick a square or portrait (4:5) photo, under about 300 KB.
2. Name it `profile.jpg` and put it in `assets/`, replacing the current one.
3. Using a different name or format? Change `profileImage` in `config.js`.

## Update social links
Open `config.js` and edit the `links` block. Each value is a full URL. Email uses `mailto:`.
- Set a link to `""` and its card disappears automatically.
- To change the order, labels or handles, edit the `cards` list in the same file.
- To add a new platform, add its URL under `links`, then add a matching entry in `cards` (pick an existing icon name).

## Change text and colours
- Name, username, tagline, intro, interests and the closing line are all in `config.js`.
- Accent colour: change `accent` in `config.js`. Other colours are at the top of `styles.css`.

## Publish with GitHub Pages
1. Create a new public repository on GitHub, e.g. `sanju-personal-site`.
2. Upload everything in this folder (keep `assets/` as a folder), or use git:
   ```
   git init
   git add .
   git commit -m "Launch site"
   git branch -M main
   git remote add origin https://github.com/sanjuvc01/sanju-personal-site.git
   git push -u origin main
   ```
3. In the repo go to **Settings → Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
4. After a minute your site is live at `https://sanjuvc01.github.io/sanju-personal-site/`.
5. For a nicer address, name the repo `sanjuvc01.github.io` and it will be served at `https://sanjuvc01.github.io/`.

## After publishing
In `index.html`, change the `og:image` line to the full URL of your photo (for example `https://sanjuvc01.github.io/sanju-personal-site/assets/profile.jpg`) so link previews show it.

## Notes
- Fonts load from Google Fonts. If they're blocked, the page falls back to system fonts.
- Animations switch off automatically for people who prefer reduced motion.
