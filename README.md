# Aero-Pressure Pro

A professional-grade tire pressure calculator for competitive road cyclists. Built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- **Parametric Calculation Engine** — Real-time tire pressure calculation using SRAM/SILCA power-law formula with width, temperature, surface, rim-type, and wheel diameter compensation
- **Preset Manager** — Save and load complete bike configurations via browser localStorage
- **Rim-Type Safety Logic** — Hooked, hookless (TSS), and semi-hooked rim safety enforcement with ISO-72.5 PSI limits
- **Briefing Mode Export** — Copy a concise race-day pressure summary to clipboard
- **Environmental Auto-Fetch** — Optional temperature auto-detection via weather API

## Tech Stack

- React 19 + TypeScript
- Vite (build tool)
- Tailwind CSS v4
- Radix UI + shadcn/ui components
- JetBrains Mono + Space Grotesk typography

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Install & Run

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

Output goes to the `dist/` directory, ready to serve with any static file server.

### Preview Production Build

```bash
npm run preview
```

## Deployment

This is a static single-page application. After running `npm run build`, deploy the `dist/` folder to any web server:

- **Nginx** — Copy `dist/` contents to your web root
- **Apache** — Copy `dist/` contents and add `.htaccess` for SPA routing
- **Docker** — Use `nginx:alpine` image and copy `dist/` to `/usr/share/nginx/html/`

Example Nginx config for SPA routing:

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/aero-pressure;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## License

MIT
