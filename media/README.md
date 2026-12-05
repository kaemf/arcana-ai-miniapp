# Media Assets (Not Tracked in Git)

Large binary media assets (PDF guides, meditation handbooks, onboarding videos) are intentionally excluded from Git via `.gitignore` (`media/*`, `!media/README.md`).

When deploying with production content, mount or place your files into this directory (or set `MEDIA_DIR` in `bot/.env`) matching the layout below:

```text
media/
├── beginners/
│   ├── Видео 1.mp4 .. Видео 4.mp4
│   └── thumbnails/
│       └── 1.jpg .. 4.jpg
├── guide/
│   ├── ru/ (guide.pdf, ask.pdf)
│   └── en/ (guide.pdf, ask.pdf)
├── instruction/
│   ├── ru/How_to_ask_Tarot.pdf
│   └── en/How_to_ask_Tarot.pdf
├── meditations/
│   └── meditation.MOV
├── start_media/
│   └── hello.MP4
└── demo_meditations/
    └── 0.pdf .. 9.pdf
```

If an asset is missing at runtime, `bot/src/base/media.ts` logs a warning and sends a graceful fallback message instead of throwing `ENOENT`.
