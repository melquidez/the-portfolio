#!/usr/bin/env bash
# Track the media files this site ACTUALLY uses so they deploy to Vercel,
# while the rest of public/assets stays git-ignored (placeholders/variants).
#
# The canonical "used" list lives in `src/components/LoadingScreen.tsx`
# (ASSETS_TO_PRELOAD). We add those files with `git add -f` because public/
# is ignored. Project hero images are EXCLUDED here - they are served from
# the Sanity CDN (see scripts/upload-heroes.mjs + hero-assets.json).
set -euo pipefail
cd "$(dirname "$0")/.."

# Extract the used asset paths from LoadingScreen (minus project heroes,
# which now come from Sanity's CDN).
mapfile -t USED < <(node -e '
const fs=require("fs");
const s=fs.readFileSync("src/components/LoadingScreen.tsx","utf8");
const m=s.match(/const ASSETS_TO_PRELOAD: string\[\] = \[([\s\S]*?)\];/);
const paths=[...m[1].matchAll(/"(.*?)"/g)].map(x=>x[1]);
const hero=["/assets/images/8pko4g12TPx6mCqPn9HmJmu8CzA_eb53.jpg","/assets/images/w08JBQPFYIq2vr4OfcD9W6vxEug_cb89.jpeg","/assets/images/2nWXrWvPxxMHSpsOkNYf8KjzP7Q_6091.jpeg","/assets/images/z3w3mzmmWHurhiPeiQFkXc5XPgU_acaf.jpeg","/assets/images/RzBOpbFyAywEXNkFbMTKVhq44_5998.jpg","/assets/images/NbFTTP3LTcQw2s8139xTJnscc_190a.jpeg","/assets/images/PF25XS5yYHguqGbVYQvOMwsfKj8_93f6.jpg","/assets/images/ulKDNEgiDhhUyFNYTa4R0eyWjdE_4879.jpeg"];
for(const p of paths){ if(!hero.includes(p)) process.stdout.write(p+"\n"); }
')

echo "Force-adding $(printf '%s\n' "${USED[@]}" | grep -c .) used public assets…"
for f in "${USED[@]}"; do
  [ -f "public$f" ] && git add -f "public$f"
done

# About page "My Journey" images (hardcoded local assets on the /about page).
# Kept separate from LoadingScreen because they are not preloaded there.
JOURNEY_IMAGES=(
  w2FmcyGiPZYmAcFpbkNNeO3Js.jpg
  hTjT0Ge5LRSHnKAHwO04a4AWwJ0_d17c.jpg
  Ehe1vw9hMmZYp7mqlDMbJjOE_d040.jpg
  1090ywzoHuKh0bmPPJb81QQzRI.jpg
  xEUHhQjoLxe4rWAKw9xE8rNsLDQ.jpg
)
for img in "${JOURNEY_IMAGES[@]}"; do
  [ -f "public/assets/images/$img" ] && git add -f "public/assets/images/$img"
done

echo "Also commit the studio/manifest/seed tooling (no secrets):"
git add scripts/hero-assets.json 2>/dev/null || true

# Favicon set + web manifest (public/ is git-ignored, so force-add them).
for f in favicon.ico apple-touch-icon.png favicon-16x16.png favicon-32x32.png android-chrome-192x192.png android-chrome-512x512.png site.webmanifest; do
  [ -f "public/$f" ] && git add -f "public/$f"
done

# Brand logos (used in Navbar: full wordmark + monogram, dark variants).
for f in logo-dark.svg logo-white.svg logo-m-dark.svg logo-m-white.svg; do
  [ -f "public/assets/brand/$f" ] && git add -f "public/assets/brand/$f"
done

echo "Done. Run: git status"
