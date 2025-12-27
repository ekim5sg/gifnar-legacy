# Gifnar Legacy — Moment Generator + Volunteer Log

A lightweight, offline-friendly “legacy moment” generator (web) plus an optional Tkinter version.
Designed for Chromebook (Crostini) dev builds and easy static deployment (Hostek / IIS).

---

## Folder Layout

`~/pyapps/gifnar-legacy/`

- `web/` — Static HTML/CSS/JS app (runs locally via `python3 -m http.server`)
- `tk/` — Optional Tkinter desktop app (Python)
- `shared/` — Reserved for shared story engine logic (future)
- `run-all.sh` — Menu launcher for web + tk

---

## Quick Start: Web (Crostini “Dev Feel”)

1) Ensure these files exist in `web/`:

- `index.html`
- `styles.css`
- `app.js`

2) Start the local server:

```bash
~/pyapps/gifnar-legacy/web/run.sh
```

3) Open in Chrome:

- http://localhost:8080

Stop the server with `CTRL+C`.

---

## Quick Start: Tkinter (Optional Desktop App)

1) Ensure this file exists in `tk/`:

- `app.py`

2) Run:

```bash
~/pyapps/gifnar-legacy/tk/run-tk.sh
```

---

## Menu Launcher

Run:

```bash
~/pyapps/gifnar-legacy/run-all.sh
```

Options:

- `1) Web server (foreground)`
- `2) Tkinter app`
- `3) Both (web background + Tkinter)`
- `4) Stop background web server`
- `0) Exit`

---

## Notes

- Everything is local-first by default (no servers, no accounts).
- Web “Saved Moments” are stored in browser `localStorage`.
- For Hostek/IIS deployments, include a `web.config` to ensure correct MIME types (especially `.wasm`).

---

## Next Upgrade Path

✅ Convert to Rust Yew WASM:

- Keep the same vibe & UI
- Add a “Volunteer Log” form (date, org, hours, reflection)
- Store entries locally and allow export to JSON/CSV for college/interviews
