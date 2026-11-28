# braide.dev — Personal Portfolio & Build Vault

A dark-themed, fully responsive personal portfolio with a built-in **Build Vault** — a living showcase where every project I ship is added, displayed and stored. Built with vanilla HTML, CSS and JavaScript. No frameworks, no build tools, no backend.

🔗 **Live site:** `https://your-username.github.io/your-repo-name` *(replace once deployed)*

---

## ✨ Features

- **Build Vault** — add new projects through a modal form; each build shows its title, category, tech stack, tagline, notes, live/repo links and cover
- **Persistent storage** — vault entries are saved to `localStorage`, so they survive page reloads on the same device
- **Featured builds** — pin a project as featured; pinned builds float to the front with a ★
- **Status badges** — every build is marked Live / In Development / Planned
- **Cover gradients** — four gradient themes (Indigo Night, Violet Pulse, Teal Wave, Graphite) render as cover art when no screenshot is provided
- **Responsive hamburger menu** — ☰ toggles the nav on mobile and closes when a link is tapped
- **Safe rendering** — all user-entered text is HTML-escaped before display (`esc()`), so vault entries can't inject markup
- **Zero dependencies** — one folder, three files, runs anywhere a browser does

## 📁 Project Structure
