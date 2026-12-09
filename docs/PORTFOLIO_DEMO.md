# Demo guide and visual evidence

## Architecture

```mermaid
flowchart TD
    S[Configured publisher pages] --> C[Cheerio, optional Playwright]
    C --> CH[Clean and chunk articles]
    CH --> EMB[Mistral embeddings when configured]
    EMB --> DB[MongoDB Atlas article and chunk storage]
    CH --> DB
    U[React news dashboard] --> API[TypeScript API]
    API --> K[Atlas keyword and optional vector retrieval]
    DB --> K
    K --> L[Groq digest generation]
    L --> API
    API --> U
```

## Screenshots to capture from the running frontend

Use the [main README](../README.md) to start the backend and frontend. Capture **real screenshots** under `docs/screenshots/` and reference them from the README once available.

1. `home.png` — home page and query interface.
2. `ingestion.png` — successful ingestion status and count with no sensitive source information.
3. `digest.png` — generated digest and question.
4. `sources.png` — cited retrieved articles and source links.
5. `empty-error.png` — sensible empty/error state.

For an end-to-end recording, demonstrate ingestion → retrieval → answer with sources. If publishers deny access or model credentials are unavailable, state that limitation rather than presenting sample output as an actual live result.

## Verification

```bash
npm ci
npm run build
npm test
cd news-digest-frontend
npm ci
npm run build
npm test
npm run lint
```

GitHub Actions runs these local checks without needing paid model keys. A full external-service test still requires permitted publishers, the configured MongoDB Atlas indexes and valid provider credentials.

## Security and reliability

Keep `.env` private; use synthetic/demo questions; avoid screenshots showing database credentials, private documents or tokens. Publisher access and LLM availability can change independently of the application.
