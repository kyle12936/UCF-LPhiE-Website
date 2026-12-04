# Lambda Phi Epsilon @ UCF: Chapter Website

The official website for the UCF chapter of Lambda Phi Epsilon. It's built with **React + Vite** (plain JavaScript) and hosted for free on **GitHub Pages**.

This README is the handoff guide for future webmasters. Most updates (a new class, new recruitment events) only require editing **one data file**. You don't need to touch any React code.

---

## Quick start

**Prerequisites:** [Node.js](https://nodejs.org) 20+ (22 recommended) and [git](https://git-scm.com).

```bash
npm install       # one time: downloads dependencies into node_modules/
npm run dev       # start a local dev server at http://localhost:5173 (auto-reloads on save)
npm run build     # production build into dist/ (CI does this for you)
npm run preview   # serve the dist/ build locally to double-check it
```

---

## Common tasks

### Add a new pledge class to the roster
Open `src/data/roster.json` and **add a new object at the end** of the array (the list is oldest to newest; the site shows newest first automatically):

```json
  {
    "className": "Omicron",
    "season": "Spring 2027",
    "nme": "First Last aka Line Name",
    "brothers": [
      { "lineNumber": 92, "lineName": "Line Name", "firstName": "First", "lastName": "Last", "famline": "Famline" },
      { "lineNumber": 93, "lineName": "Line Name", "firstName": "First", "lastName": "Last", "famline": "Famline" }
    ]
  }
```

- Remember the comma between the previous class's `}` and the new `{`.
- Leave `"famline": ""` empty if unknown. The site shows "—".
- **Never put phone numbers, birthdays, or other private info in this file.** Everything in it is public.
- The class automatically gets its own page at `/#/roster/<class-name>` (e.g. `/#/roster/charter-beta`) and a tile on the Roster page. No code changes needed.

### Add or update brother photos
Drop each photo into `public/photos/`, **named by line number**: `public/photos/77.jpg` is brother #77.

- Any size works; photos are cropped to a 4:5 portrait automatically (centered, top-aligned). Roughly 800×1000 px is plenty. Larger files slow the site down.
- Until a photo exists, the card shows the brother's initials.
- To use a different filename or format (e.g. `.png`), add a `"photo"` field to that brother in `roster.json`:
  ```json
  { "lineNumber": 77, "lineName": "...", "firstName": "...", "lastName": "...", "famline": "...", "photo": "photos/donny.png" }
  ```

### Edit About page or Recruitment page text
Open `src/data/chapter.js`. It holds:
- `chapter`: names, motto, national website link
- `aboutNational` / `aboutChapter`: About page paragraphs (one string = one paragraph)
- `recruitment`: intro text, **events list**, contact note
- `socials`: Instagram/email links (leave `url: ''` to hide one)

Adding a recruitment event:
```js
events: [
  { name: 'Info Night', date: 'Aug 25, 2027', time: '7:00 PM', location: 'Student Union 218' },
],
```

### Change colors or fonts
All colors are CSS variables at the top of `src/index.css` (`--blue`, `--accent`, ...).

### Replace the crest / wordmark
Swap `public/crest.png` or `public/wordmark.png` with a new file of the same name.

### Add a new page
1. Create `src/pages/MyPage.jsx` (and `MyPage.css` if needed). Copy `Recruitment.jsx` as a template.
2. Add a `<Route path="/my-page" element={<MyPage />} />` in `src/App.jsx`.
3. Add `{ to: '/my-page', label: 'My Page' }` to the `links` array in `src/components/Navbar.jsx`.

---

## Project structure

```
├── index.html                 # HTML shell (page title, fonts, favicon)
├── vite.config.js             # build config
├── package.json               # dependencies + npm scripts
├── public/                    # static files served as-is (crest.png, wordmark.png)
│   └── photos/                #   brother photos, named <lineNumber>.jpg
├── .github/workflows/deploy.yml  # auto-deploys to GitHub Pages
└── src/
    ├── main.jsx               # entry point: mounts <App/> inside a HashRouter
    ├── App.jsx                # layout (Navbar, page, Footer) + routes
    ├── index.css              # global styles + color variables
    ├── data/
    │   ├── roster.json        # ★ brothers, grouped by class
    │   ├── chapter.js         # ★ editable site text + links
    │   └── rosterUtils.js     #   helpers: class URL slugs, photo paths
    ├── components/            # reusable pieces
    │   ├── Navbar.jsx         #   top nav (hamburger menu on mobile)
    │   ├── Footer.jsx
    │   ├── ClassSection.jsx   #   class heading + grid of cards (search results)
    │   └── BrotherCard.jsx    #   one brother: photo, line #, line name, name, famline
    └── pages/                 # one file per page/route
        ├── About.jsx          #   /            (home)
        ├── Roster.jsx         #   /#/roster    (class tiles + search across all brothers)
        ├── ClassPage.jsx      #   /#/roster/<class>  (one page per class)
        └── Recruitment.jsx    #   /#/recruitment
```

Each component has a matching `.css` file next to it. It's plain CSS with no frameworks.

**Why the `#` in URLs?** The site uses `HashRouter`. GitHub Pages only serves static files, so a normal URL like `/roster` would 404 on refresh. With `/#/roster`, the server always serves `index.html` and React picks the page.

---

## Deployment (GitHub Pages)

Deploys are automatic: **every push to `main` rebuilds and publishes the site** through `.github/workflows/deploy.yml`.

One-time setup for a new repo:
1. Create a GitHub repo and push this project to the `main` branch.
2. Go to repo **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Push. The **Actions** tab shows progress, and the site goes live at `https://<owner>.github.io/<repo>/`.

A custom domain can be added later under Settings → Pages.

### Handing off to the next webmaster
- **Recommended:** keep the repo in a **chapter-owned GitHub organization** (for example `ucf-lphie`), not a personal account. Add each new webmaster as an org member/owner so access never depends on one person.
- If it's on a personal account, transfer it with Settings → General → Danger Zone → Transfer ownership.
- Pass along this README and any domain or registrar logins.

---

## Privacy note
The original roster spreadsheet contains phone numbers and birthdays. **Spreadsheets (`*.xlsx`, `*.csv`) are git-ignored on purpose. Never commit them.** Only public fields go in `roster.json`.
