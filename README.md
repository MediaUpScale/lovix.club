# Lovix

Static HTML/CSS/JS served via Cloudflare Workers static assets (`wrangler.toml`, `worker.js`).

## Model / funnel pages

Creator funnels live under paths like `/lada/` and `/moo/` (profile + `/watch/`).

### In-app browser escape

Facebook, Instagram, TikTok, Threads, and similar in-app webviews get a Bouncy-style escape to the system browser. Logic lives in `js/escape.js`.

**Add escape to a new model page:** in `<head>`, immediately after charset/viewport (before the age gate or other scripts):

```html
<script type="module" src="/js/escape.js"></script>
```

Copy from `lada/index.html` or `moo/index.html`. Do not change affiliate URLs or `js/age.js` behavior; escape runs first in webviews only.

**Tests:** `node tests/escape.test.mjs`

## Deploy

Configure and deploy with Wrangler per `wrangler.toml`.