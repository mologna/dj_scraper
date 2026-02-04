/**
 * Spotify API configuration.
 * Credentials are read from environment variables with mock fallbacks for development.
 * Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET for real API access.
 */
const MOCK_CLIENT_ID = 'mock_client_id';
const MOCK_CLIENT_SECRET = 'mock_client_secret';

export const spotifyConfig = {
  clientId: process.env.SPOTIFY_CLIENT_ID ?? MOCK_CLIENT_ID,
  clientSecret: process.env.SPOTIFY_CLIENT_SECRET ?? MOCK_CLIENT_SECRET,
  tokenUrl: 'https://accounts.spotify.com/api/token',
  apiBaseUrl: 'https://api.spotify.com/v1'
};
