/**
 * Proof-of-concept: Spotify API search.
 * Run with: npx ts-node src/spotify/example.ts
 * Requires SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET env vars for real API access.
 */
import { SpotifyClient } from './spotifyClient';

async function main() {
  const client = new SpotifyClient();

  try {
    const results = await client.searchTracks('artist:Daft Punk track:Get Lucky', {
      limit: 5
    });

    console.log(`Found ${results.tracks.total} tracks`);
    results.tracks.items.forEach((track, i) => {
      const artists = track.artists.map((a) => a.name).join(', ');
      console.log(`  ${i + 1}. ${artists} - ${track.name} (${track.uri})`);
    });
  } catch (err) {
    console.error('Search failed:', err instanceof Error ? err.message : err);
    if (
      process.env.SPOTIFY_CLIENT_ID === undefined ||
      process.env.SPOTIFY_CLIENT_SECRET === undefined
    ) {
      console.log(
        '\nTip: Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET for real API access.'
      );
    }
  }
}

main();
