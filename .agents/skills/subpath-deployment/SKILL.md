---
name: subpath-deployment
description: Guidelines for setting up Vite web applications for GitHub Pages and subpath deployments with relative asset resolution and automated gh-pages publishing.
---

# Subpath Deployment Skill & Best Practices

When building or deploying web applications hosted on GitHub Pages or subpath domains (e.g. `https://username.github.io/repo-name/`):

1. **Vite Configuration**:
   - Always set `base: './'` in `vite.config.js` so asset bundles load relative to current path (`./assets/index-xxx.js`) rather than root (`/assets/index-xxx.js`).

2. **Image & Static Asset References**:
   - Never use leading slashes for image references (e.g. avoid `/images/logo.png`).
   - Use relative paths (`./images/logo.png`) across all data files, React components, and HTML tags.

3. **Deployment Workflow**:
   - Include `.github/workflows/deploy.yml` with `actions/deploy-pages`.
   - Add `"predeploy": "npm run build"` and `"deploy": "npx gh-pages -d dist"` to `package.json`.
