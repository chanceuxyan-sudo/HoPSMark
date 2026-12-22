# HoPSMark Demo Page

Static GitHub Pages audio and spectrogram companion page for **HoPSMark: Host-preserving subspace modulation for speech watermarking across neural codecs**.

Live demo: https://chanceuxyan-sudo.github.io/HoPSMark/

## Structure

- `index.html`: Focused four-section static page covering Abstract, Architecture, Table 1 Audio Demo and Spectrogram Visualization, and Citation (works directly over `file://` and GitHub Pages without build tools)
- `assets/style.css`: Custom editorial acoustic-science stylesheet aligned with the paper figures
- `assets/app.js`: Interactive Table 1 group tabs, channel selectors, multi-speaker switcher, Quick A/B host playback, mutual-exclusion audio controls, real decoded bitstream visualization, image lightbox, and BibTeX copy
- `assets/table1_demo_data.js` & `assets/table1_demo_data.json`: Structured metadata, real blind-extractor decoded bitstreams, and clip PESQ-WB/SNR metrics for all 780 samples across 26 Table 1 conditions, 3 LibriSpeech speakers, and 10 systems (Original Host + 9 watermarking methods)
- `assets/figures/`: High-DPI PNG exports of the framework diagram (`fig2_architecture.png`), clean spectral footprint (`fig_spectrogram_v6.png`), and 12-codec FMA overview (`fig_per_codec_pmr_specom.png`)
- `assets/audio/`: 780 audio samples across all 26 Table 1 conditions (30 lossless 16 kHz mono WAV files for Clean and 750 mono 16 kHz M4A files for post-channel playback)
- `assets/specs/`: 780 paired Log-Mel and absolute residual spectrogram images in WebP format
