# DJ List Scraper

A utility for scraping popular DJ music sites and retrieving their top 100 lists for utilization in DJ Music Libraries.

This utility is WiP.

# Running

## Prerequisites
* Node.js v24.x.

## Running
(WiP)
User must install all package dependencies as well as playwright.

```
npm install
npx playwright install
```

## Spotify API (Phase 1)

A Spotify Web API client is available in `src/spotify/` for searching tracks and future playlist creation.

- **Credentials**: Set `SPOTIFY_CLIENT_ID` and `SPOTIFY_CLIENT_SECRET` (see `.env.example`). When unset, mock values are used and API calls will fail.
- **Proof of concept**: Run `npm run spotify:search` to test the search API (requires real credentials).
