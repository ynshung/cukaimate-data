# Domain Glossary

Shared domain terms used across code, tests, and architecture reviews in `cukaimate-data`.

- **Catalog**: The complete input dataset for CukaiMate: all configured **Financial Years**, their **Locale Bundles**, and **Announcements**.
- **Financial Year**: The canonical English Form BE tax schema for a single assessment year (sections, questions, visibility conditions, limits, filing dates, and calculations).
- **Locale Bundle**: A non-English translation package for one Financial Year, pairing a **Locale Overlay** (translated section titles, question copy, tips, and select option labels) with translated explanatory **Notes**.
- **Announcement**: An in-app notice surfaced on the CukaiMate Home screen, optionally bounded by an active date window and carrying per-locale `i18n` copy.
- **Artifact**: A compiled static JSON output file emitted into `build/` (such as `FY2026/index.json`, `FY2026/notes.json`, `v2/FY2026/i18n/ms.json`, or a root manifest), tracked by relative path, 10-character MD5 `version`, and UTF-8 byte `size`.
- **Catalog Compiler**: The deep, pure in-memory module (`src/compiler.ts`) that validates a **Catalog** and compiles it into v1 and v2 **Artifacts** without touching the filesystem.
