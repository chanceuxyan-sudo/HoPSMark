# HoPSMark Demo Page

Static GitHub Pages companion showcase for **HoPSMark: Host-preserving subspace modulation for speech watermarking across neural codecs**.

## Structure

- `index.html`: Single-page static showcase (works directly over `file://` and GitHub Pages without build tools)
- `assets/style.css`: Custom editorial acoustic-science stylesheet aligned with the paper figures
- `assets/app.js`: Interactive speaker/utterance switchers, synchronized one-at-a-time audio playback, tabbed tables, image lightbox, and BibTeX copy
- `assets/demo_data.js` & `assets/demo_data.json`: Structured metadata for all 82 audio clips across 3 demo suites
- `assets/figures/`: High-DPI PNG exports of all 8 manuscript figures
- `assets/audio/`: 82 lossless 16 kHz mono WAV audio samples across Suites A, B, and C
- `assets/specs/`: 82 paired Log-Mel + absolute residual difference spectrograms

## Publishing to GitHub Pages

```bash
git init
git add .
git commit -m "Initial HoPSMark demo page"
git branch -M main
git remote add origin https://github.com/<USERNAME>/<REPO>.git
git push -u origin main
```

Then enable **Settings → Pages → Deploy from a branch (`main` / `/ (root)`)** in GitHub.
