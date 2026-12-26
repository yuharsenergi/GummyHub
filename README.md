# My Apps Landing Page

A minimal portal landing page uniting access to multiple department applications (`GummyJay`, `GummyFrog`, `GummyStore`, `GummyAnt`, `GummyMark`, `GummyBat`) in one clean, adaptive interface (Light / Dark mode), **100% ready to run offline on an internal intranet**.

Each application tile acts as a redirect link to its standalone app so `localStorage` caches, internal tabs, and library versions stay completely isolated without conflicts.

---

## 1. Key Project Structure

```text
.
├── index.html                  # No external CDN links
├── package.json                # Local Tailwind CSS v4 & bundled fonts
├── vite.config.ts              # Vite build + @tailwindcss/vite plugin
└── src/
    ├── main.tsx                # React entry point
    ├── index.css               # Adaptive CSS theme (Light/Dark), dot grid & hover spotlight
    ├── App.tsx                 # 3x2 redirect tile grid + theme toggle
    ├── data/
    │   └── appsConfig.ts       # Edit labels, hover descriptions, URLs, & accents here
    └── utils/
        ├── theme.ts            # Theme helpers & safe URL sanitizer
        └── theme.test.ts       # Unit tests (node:test)
```

---

## 2. Why It Works 100% Offline (Zero CDN)

This project **does not use external CDNs** such as `cdn.tailwindcss.com` or Google Fonts:

- **Tailwind CSS v4** is installed locally (`tailwindcss` + `@tailwindcss/vite`) and compiled into a static stylesheet inside `dist/assets/`.
- **Local fonts** (`Bricolage Grotesque` & `Plus Jakarta Sans`) are installed locally via `@fontsource/*` and bundled into `dist/assets/` as `.woff2` files.
- **Icons** (`lucide-react`) and **animations** (`framer-motion`) are bundled directly into the static JavaScript output.

Once built, the `dist/` folder makes zero requests to the public internet.

> **Important:** Do not add `<link href="https://fonts.googleapis.com/...">` or `<script src="https://cdn.tailwindcss.com">` to `index.html`, as external URLs will fail on an air-gapped intranet server.

---

## 3. Installing & Downloading Dependencies (On an Internet-Connected Machine)

Run these commands on a laptop or build machine with internet access:

```bash
# 1. Clone the repository from GitHub
git clone https://github.com/<username>/<repo-name>.git
cd <repo-name>

# 2. Install all packages (including Tailwind CSS v4 & local fonts)
npm install
```

If setting up a fresh repository and you need to explicitly download Tailwind CSS and local fonts:

```bash
npm install tailwindcss @tailwindcss/vite @fontsource/bricolage-grotesque @fontsource/plus-jakarta-sans
```

*(Commit `package-lock.json` to GitHub so dependency versions stay consistent.)*

---

## 4. Deploying to a 100% Offline Staging Server (Intranet)

### Option A — Build Online, Copy `dist/` to the Server (Recommended)

With this approach, your offline staging server **does not need internet access or Node.js**:

1. On an internet-connected machine, run:
   ```bash
   npm run build
   ```
2. A **`dist/`** folder is generated containing static files (`index.html` and `assets/` with compiled CSS, JS, and `.woff2` fonts).
3. Transfer the contents of **`dist/`** to your staging server (via SCP, SFTP, or your approved internal transfer method):
   ```bash
   scp -r dist/* user@staging-server:/var/www/my-apps-landing-page/
   ```
4. Point your static web server (Nginx / Caddy / Apache / IIS) to `/var/www/my-apps-landing-page/`.

### Option B — If the Offline Staging Server Must Run `npm install` / Build

If internal policy requires running the build directly on the offline server:

1. On an internet-connected machine, populate a local npm cache and archive it with the source files:
   ```bash
   npm ci --cache .npm-cache --prefer-offline
   tar -czf my-apps-offline-bundle.tar.gz .npm-cache package.json package-lock.json src index.html vite.config.ts tsconfig.json
   ```
2. Transfer `my-apps-offline-bundle.tar.gz` to the offline staging server.
3. Extract, install from the local cache, and build offline:
   ```bash
   tar -xzf my-apps-offline-bundle.tar.gz
   npm ci --offline --cache .npm-cache
   npm run build
   ```

---

## 5. Editing Hover Descriptions, Names, Colors, and Redirect URLs

All launcher configuration lives in one file: **`src/data/appsConfig.ts`**.

```ts
{
  id: 'gummyjay',
  label: 'GummyJay',
  description: 'Editor JSON dengan tab dan simpan sesi terakhir', // <-- text shown on hover
  url: '/gummyjay/',                                           // <-- redirect URL
  accentHex: '#1D4ED8',                                        // <-- light mode hover accent
  accentDarkHex: '#60A5FA',                                    // <-- dark mode hover accent
  openInNewTab: false,                                         // <-- set true to open in new tab
  deployed: true,                                              // <-- set false to show "bread not cooked yet" page
},
```

- **Change hover text:** edit the `description` property.
- **Change target URL:** edit the `url` property (supports subpaths like `'/gummyjay/'` or full intranet URLs like `'http://10.10.0.15:5174'`).
- **Mark an app as not live yet:** set `deployed: false` — clicking the tile opens the interactive *"Oops, the bread is not cooked yet."* page instead of a browser 404.
- **Unknown or missing routes:** any missing path (e.g. `/missing-app`) routed to `index.html` by Nginx (`error_page 404 /index.html;`) also renders this friendly fallback page automatically.
- **Add another app:** append a new object to the `APPS_CONFIG` array. The responsive grid adjusts automatically.

---

## 6. Single Server / Single Port Intranet Setup (Nginx Subpaths)

If you host all applications (`My Apps Landing Page`, `GummyJay`, `GummyFrog`, etc.) on one intranet server and port (`80` / `443`):

1. Set the `base` path in each standalone app's `vite.config.ts` (for example in `gummyjay/vite.config.ts`):
   ```ts
   export default defineConfig({
     base: '/gummyjay/',
     // ... other config
   });
   ```
   Then run `npm run build` in each repository.
2. Give each app a unique `localStorage` key prefix (e.g. `gummyjay_last_session`, `gummyfrog_last_session`) so caches do not overwrite each other under the same origin.
3. Example Nginx config:
   ```nginx
   server {
     listen 80;
     server_name intranet.company.local;

     # Main landing page
     location / {
       root /var/www/my-apps-landing-page;
       try_files $uri $uri/ /index.html;
     }

     # GummyJay standalone app
     location /gummyjay/ {
       alias /var/www/gummyjay/;
       try_files $uri $uri/ /gummyjay/index.html;
     }

     # GummyFrog standalone app
     location /gummyfrog/ {
       alias /var/www/gummyfrog/;
       try_files $uri $uri/ /gummyfrog/index.html;
     }
   }
   ```

*(If each app runs on its own IP, port, or subdomain, simply enter the full URL in `src/data/appsConfig.ts` — browsers isolate `localStorage` per origin automatically.)*

---

## 7. GitHub Push Checklist

Do **not** commit (already excluded by `.gitignore`):
- `node_modules/`
- `dist/`
- `.env` files

Make sure to **commit**:
- `package.json` and `package-lock.json`
- `src/`, `index.html`, `vite.config.ts`, `tsconfig.json`, `README.md`

Initial push commands:

```bash
git init
git add .
git commit -m "feat: offline department application launcher"
git branch -M main
git remote add origin https://github.com/<username>/<repo-name>.git
git push -u origin main
```

---

## 8. Development & Verification Commands

```bash
npm run dev                            # Start local dev server (port 3000)
npm run lint                           # Type-check with TypeScript (tsc --noEmit)
npm run build                          # Build offline static assets into dist/
npx tsx --test src/utils/theme.test.ts # Run unit tests for theme & URL utilities
```

---

powered by ait studio
