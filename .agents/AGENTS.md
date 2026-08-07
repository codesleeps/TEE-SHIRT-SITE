# Workspace Agent Rules & Learned Practices

## Web Application Deployment & Static Asset Guidelines

### 1. Relative Asset & Image Paths for Subpath Deployments (GitHub Pages)
- **Always use relative paths (`./images/photo.png`, `./assets/`) for static assets, image `src` attributes, and CSS references.**
- **Never use absolute root-leading paths (`/images/...`, `/assets/...`)** in web applications that may be hosted on subpaths (e.g., `https://username.github.io/repository-name/`).
- In `vite.config.js`, **always set `base: './'`** to ensure Vite compiles script tags, stylesheets, and asset links with relative paths (`./assets/index-xxx.js`) instead of absolute domain root paths (`/assets/index-xxx.js`).

### 2. GitHub Pages Deployment Configuration
- When setting up or troubleshooting GitHub Pages for Vite/React applications:
  - Add `.github/workflows/deploy.yml` using `actions/deploy-pages` or configure `npx gh-pages -d dist`.
  - Remember that GitHub Pages serving raw `main` root delivers uncompiled `index.html` with `<script type="module" src="/src/main.jsx">`, causing `SyntaxError` on browsers due to unparsed JSX.

### 3. Mobile Responsive Layout & Fluid Typography Best Practices
- **Fluid Typography**: Use CSS `clamp()` for headline titles (e.g., `font-size: clamp(1.65rem, 7vw, 3.8rem)`) and body copy so text scales down smoothly to 320px screen width without horizontal overflow.
- **Word Wrapping**: Always apply `word-break: break-word; overflow-wrap: break-word;` on responsive titles, and hide desktop line breaks `<br>` on mobile viewports using media queries.
- **Hero Image Framing & Overlays**:
  - Set `object-position: center 15%` (or top-focused coordinates) on mobile hero images to keep key visual subjects in frame.
  - On mobile viewports, transition horizontal gradient overlays (`90deg`) to vertical gradient overlays (`180deg`) to maintain high contrast for white text while keeping background imagery visible.
  - Stack action buttons and micro badges vertically on small screens (`max-width: 640px`) with full-width touch targets.

### 4. Cloudflare DNS & SSL/TLS Best Practices for GitHub Pages Custom Domains
- **Proxy Status (Orange Cloud 🟧)**: Keep DNS records set to **Proxied (Orange Cloud 🟧)** when using Cloudflare with custom domains to ensure instant SSL certificate delivery for visitors.
- **SSL/TLS Encryption Mode**: Always use **Flexible** mode when connecting Cloudflare to GitHub Pages origin unless GitHub Pages has explicitly finished issuing a verified custom domain certificate on its backend. Using Full or Full (strict) before GitHub issues its backend cert causes Cloudflare to throw **Error 526 (Invalid SSL Certificate)**.
- **Always Use HTTPS**: Enable **Always Use HTTPS** and **Automatic HTTPS Rewrites** in Cloudflare (Edge Certificates) to automatically redirect all unencrypted `http://` traffic to `https://` and prevent "Not Secure" browser warnings.


