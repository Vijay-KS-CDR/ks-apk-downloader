# KS APK Downloader

Static HTML/CSS/JS APK download portal (no Node.js, no build step, no stored APK binaries).

## Usage
- Open the page and enter any GitHub `owner/repo` (e.g. `Vijay-KS-CDR/KS-Music`) or a direct `.apk` URL.
- Share pre-loaded links using URL query parameters:
  - `?repo=owner/repo&name=App+Name`
  - `?apk=https://example.com/app.apk&name=App+Name`
  - Optional `&desc=...` and `&icon=...`
