# PTL DentOS

PTL DentOS is a polished front-end prototype for a dental practice operating system from Parker Tech Labs. It includes the supplied design direction across five product screens:

- Login and welcome screen
- Executive dashboard
- Patient directory
- Patient profile and clinical workspace
- Interactive digital dental chart / odontogram

The app is built with Vite and React, uses a Pages-safe `/DentOS/` base path, and includes a GitHub Actions workflow for GitHub Pages deployment.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## GitHub Pages

This repo includes a GitHub Actions workflow in `.github/workflows/pages.yml`. After the code is pushed to `main`, enable GitHub Pages with **GitHub Actions** as the source if GitHub does not enable it automatically.

Expected deployed URL after Pages finishes:

```text
https://bparker81597.github.io/DentOS/
```
