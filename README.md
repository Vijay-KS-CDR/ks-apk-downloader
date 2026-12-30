# APK Downloader

A clean, general-purpose static HTML/CSS/JS **APK Downloader** portal (no Node.js, no build step).

## Features
- **Load any GitHub Repo:** Enter `owner/repo` (e.g. `Vijay-KS-CDR/KS-Music`) to fetch the latest `.apk` releases, file sizes, download counts, and release notes.
- **Direct APK URL Mode:** Paste any direct `.apk` download link with an optional app name to render a clean download card.
- **Shareable Links:** Generates ready-to-share URLs using query parameters:
  - `?repo=owner/repo` (optionally `&name=App+Name&desc=Short+description`)
  - `?apk=https://example.com/app.apk&name=App+Name`
- **Zero Dependencies:** Pure HTML, CSS, and vanilla JavaScript — ready for GitHub Pages.
