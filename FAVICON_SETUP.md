# Favicon Setup Instructions

The metadata configuration is ready in `src/app/layout.tsx`. Now you need to generate the actual favicon files from your profile image (`public/images/profile.webp`).

## Files Needed in `/public/`

| File | Size | Purpose |
|------|------|---------|
| `favicon.ico` | 16x16, 32x32, 48x48 | Classic favicon (multi-size ICO) |
| `favicon-16x16.png` | 16x16 | Modern browsers |
| `favicon-32x32.png` | 32x32 | Modern browsers |
| `favicon-48x48.png` | 48x48 | Windows tiles |
| `favicon-192x192.png` | 192x192 | Android/Chrome |
| `favicon-512x512.png` | 512x512 | Android/Chrome splash |
| `apple-touch-icon.png` | 180x180 | iOS home screen |
| `safari-pinned-tab.svg` | Vector | Safari pinned tab (monochrome) |

## Quick Generation Options

### Option 1: Online (Easiest)
1. Go to **[realfavicongenerator.net](https://realfavicongenerator.net/)**
2. Upload `public/images/profile.webp`
3. Configure:
   - Use your profile photo as the base
   - Enable "Generate a favicon.ico with multiple sizes"
   - Enable "Generate Apple touch icons"
   - Enable "Generate Android Chrome icons"
   - Enable "Generate a Web App Manifest"
   - For Safari pinned tab: create a simple monochrome version (your initials "FB" or a simplified icon)
4. Download the package and extract to `/public/`

### Option 2: CLI with Sharp (if you have Node.js)
```bash
cd /home/brizotti/repos/portifolio
npx sharp-cli public/images/profile.webp -o public/favicon-16x16.png -w 16 -h 16
npx sharp-cli public/images/profile.webp -o public/favicon-32x32.png -w 32 -h 32
npx sharp-cli public/images/profile.webp -o public/favicon-48x48.png -w 48 -h 48
npx sharp-cli public/images/profile.webp -o public/favicon-192x192.png -w 192 -h 192
npx sharp-cli public/images/profile.webp -o public/favicon-512x512.png -w 512 -h 512
npx sharp-cli public/images/profile.webp -o public/apple-touch-icon.png -w 180 -h 180
```

Then create `favicon.ico` from the PNGs:
```bash
# Using imagemagick
magick convert public/favicon-16x16.png public/favicon-32x32.png public/favicon-48x48.png public/favicon.ico
```

### Option 3: Using the existing `icon.tsx` as base
The current `src/app/icon.tsx` generates a 32x32 "FB" icon. You can keep this as a fallback, but static files are better for caching and performance.

## For Safari Pinned Tab (`safari-pinned-tab.svg`)

Create a simple monochrome SVG with your initials:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <text x="50" y="68" font-size="60" font-weight="bold" text-anchor="middle" fill="currentColor">FB</text>
</svg>
```

Save as `public/safari-pinned-tab.svg`.

## Verification

After placing files in `/public/`, run:
```bash
npm run dev
```

Check in browser dev tools:
- Application → Manifest (should show your icons)
- Network → Filter "img" → reload (should load favicon files)

## What's Already Configured

✅ `src/app/layout.tsx` - Metadata with `icons` configuration
✅ `public/site.webmanifest` - PWA manifest
✅ `src/app/icon.tsx` - Dynamic 32x32 fallback (generates "FB" icon)
✅ `src/app/apple-icon.tsx` - Dynamic 180x180 fallback (generates "FB" icon)

The static files in `/public/` will take precedence over the dynamic ones.