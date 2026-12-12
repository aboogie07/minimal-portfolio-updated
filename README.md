# Mannequ.in — Personal Profile Site

A minimal, dark, single-page personal profile / link-in-bio site inspired by [scael.ing](https://scael.ing/).

Pure static HTML + CSS. No build step required. Deploy anywhere.


## New Update!
- Settings panel (gear button or "S") with live preview, auto-saved to localStorage
- 10 themes: System, Dark, Light, Mocha, Nord, Dracula, Gruvbox, Solarized,
  Matrix, High contrast, plus Custom colours
- Accent override with WCAG contrast readout; accent glow (off/soft/strong)
- Profile photo upload (square crop, 512px) with initials placeholder fallback
- Optional Matrix rain background (colour, opacity, speed, size, trail, charset)
- Font, text size, photo shape, link labels and reduce-motion options
- YouTube added to main links; optional extra links with per-link toggles
- Links now defined in one list in js/app.js
- Saved settings apply from <head> to avoid a flash of the default theme

## Features

- Centered avatar + name + short title
- Clean row of social icons (SVG)
- Fully responsive
- Dark theme
- Extremely lightweight
- Works on any static host or self-hosted server

## Quick Customization

Edit `index.html`:

1. **Avatar**  
   Replace `assets/avatar.png` with your own image (recommended: square, 400×400 or larger).

2. **Name & title**  
   Change the text inside:
   ```html
   <h1 class="name">Your Name</h1>
   <p class="title">Your Title · @handle</p>
   ```

3. **Social links**  
   Update the `href` attributes of the `<a>` tags in the `.socials` section.  
   You can freely add, remove, or reorder icons. Keep the SVG icons or replace them.

4. **Page title & meta**  
   Update `<title>` and the description meta tag.

## Deployment Options

### 1. Cloudflare Pages (recommended free)
- Push this folder to a GitHub/GitLab repo
- Connect the repo in Cloudflare Pages
- Build command: leave empty (or `echo "static"`)
- Output directory: `/` (root)
- Add custom domain `mannequ.in`

### 2. GitHub Pages
- Push to a repository
- Settings → Pages → Deploy from branch (`main` / root)

### 3. Self-hosted (VPS / home server)
Use any static file server:

**Caddy (easiest HTTPS)**
```caddy
mannequ.in {
    root * /path/to/mannequ.in
    encode zstd gzip
    file_server
}
```

**nginx**
```nginx
server {
    listen 80;
    server_name mannequ.in;
    root /path/to/mannequ.in;
    index index.html;
    location / {
        try_files $uri $uri/ =404;
    }
}
```

**Python (quick test)**
```bash
python3 -m http.server 8080
```

**Docker (Caddy)**
```yaml
services:
  web:
    image: caddy:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./:/usr/share/caddy
      - caddy_data:/data
    restart: unless-stopped

volumes:
  caddy_data:
```

### 4. Cloudflare Tunnel (home server, no open ports)
Point a tunnel at the local static server. Perfect for true self-hosting behind CGNAT.

## File Structure

```
mannequ.in/
├── index.html          # Main page
├── css/
│   └── style.css       # Styles
├── assets/
│   ├── avatar.png      # Your profile image (replace this)
│   └── favicon.ico     # Optional favicon
└── README.md
```

## License

Do whatever you want with this. No attribution required.
