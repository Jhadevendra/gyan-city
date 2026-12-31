# ICGCET 2027 website: run it on your computer

## 1. Install Node.js (once)
Download the LTS version from https://nodejs.org and install it with the default options.
Then open a new terminal and check:

    node -v
    npm -v

Both should print a version number.

## 2. Unzip the project
Unzip "ICGCET 2027 source.zip". You get a folder named `icgcet-2027`.

- Windows: right-click the zip > Extract All.
- Mac: double-click the zip.

## 3. Start the website

### Easy way
- Windows: double-click `start-windows.bat`. If Windows shows a blue warning, check that the
  file came from someone you trust, then choose More info > Run anyway.
- Mac: open Terminal, type `bash ` (with a space), drag `start-mac.command` onto the window,
  press Enter.

The first start installs what it needs (internet required). The browser then opens by itself.
Keep the window open while you use the site; close it to stop.

### Manual way
Open a terminal inside the folder that contains `package.json`:
- Windows: click the folder's address bar, type `cmd`, press Enter.
- Mac: open Terminal, type `cd ` (with a space), drag the folder onto the window, press Enter.
- VS Code: File > Open Folder, then Terminal > New Terminal.

Then run:

    npm install     (first time only)
    npm run dev

The browser opens at http://localhost:5173 (or the address shown). Stop with Ctrl + C.
The site uses the green theme. For the blue version: `npm run dev -- --mode blue`

## 4. Public pages and admin panel
| Page | Address | Who |
|---|---|---|
| Committee | `/committee` | Everyone |
| Join the TPC | `/committee/apply` | Everyone |
| Register to attend | `/register` | Everyone |
| Admin panel | `/admin` (or "Organiser login" at the bottom of any page) | Organisers only |

For example `http://localhost:5173/admin`. The panel needs the server, so it does not work from a
single HTML preview file or on static hosting.

**Signing in:** enter your name (shown in the sidebar as "Admin : name") and the password.

**Admin password:** created on the first start and saved in `server-data/admin-password.txt`.
To change it, edit that file (use a long one), then restart. An `ADMIN_PASSWORD`
environment variable, if set, takes priority.

**Approving someone:** TPC applications > open the person > choose the committee, write a short
brief > Approve and publish. Nobody appears on the website before that.
**Photos and order:** Committee directory > open a committee > Edit (add a photo), or drag /
use the arrows to reorder. You can also add members yourself.

**Registrations:** open Registrations to approve or decline attendee requests. No email is sent
automatically and no payment is taken; use the Email button to tell the person.
**Speakers, Sessions, Sponsors:** add, edit, reorder or hide what the public pages show.

**Your data** (applications, registrations, photos, password) is in the `server-data` folder.
Back it up. Never share it or include it in a zip you send to others.

## 5. Which command do I need?
| Command | What it does | When to use it |
|---|---|---|
| `npm run dev` | Runs the site and admin panel, refreshes when you edit files | Viewing and editing on your computer |
| `npm run build` | Creates the optimised website in the `dist` folder | Before putting it online |
| `npm start` | Serves `dist` plus the admin panel | On your live server, after `npm run build` |
| `npm run preview` | Local check of the last build | Optional |

To only view or edit the site, `npm run dev` is enough.

## 6. Put it online
The admin panel needs a host that **runs Node.js (version 18 or newer)** and **keeps files
between restarts** (a VPS, a paid Render or Railway service with a persistent disk, or cPanel
with "Setup Node.js App").

    npm install
    npm run build      (or: npm run build:blue)
    npm start

Settings (environment variables):
- `PORT`: set by most hosts automatically.
- `ADMIN_PASSWORD`: a long password of your own.
- `DATA_DIR`: folder on the persistent disk, for example `/var/data/icgcet`.
- `TRUST_PROXY=1`: when the host sits in front of the app (Render, Railway, Nginx).

Use HTTPS on the live site so the password is encrypted.

**Static hosting only (Netlify, Vercel, plain cPanel):** upload the contents of `dist`. The website
works and shows the committee list built into the code, but there is no admin panel and the
application and registration pages ask people to email instead. On Apache add a `.htaccess` file:

    RewriteEngine On
    RewriteBase /
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.html [L]

## 7. Change content and photos
- Text, dates, fees: `src/data/icgcetData.ts` (README.md lists what lives elsewhere).
- Photos: put files in `public/photos/`, then set their paths in `photos` at the end of
  `src/data/icgcetData.ts`, for example `hero: '/photos/hall.jpg'`.
- Committee, speakers, sessions, sponsors: use the admin panel. `src/data/content.json` and `src/data/committee.json` are only the starting lists, read on the
  first start (and by static hosting).

## If something goes wrong
| Message | Fix |
|---|---|
| `node` or `npm` is not recognised | Install Node.js, then close and reopen the terminal. |
| "running scripts is disabled on this system" | You are in PowerShell. Use Command Prompt (`cmd`). |
| Could not read `package.json` | You are in the wrong folder. See step 3. |
| Port 5173 is in use | Use the new address the terminal shows. |
| `npm install` fails | Check your internet, delete `node_modules`, run it again. |
