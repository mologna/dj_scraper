/**
 * Spotify API configuration.
 * Credentials are read from environment variables with mock fallbacks for development.
 * Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET for real API access.
 */
const MOCK_CLIENT_ID = 'mock_client_id';
const MOCK_CLIENT_SECRET = 'mock_client_secret';

export const SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token';
export const SPOTIFY_API_BASE_URL = 'https://api.spotify.com/v1';
export const SPOTIFY_GRANT_TYPE = 'client_credentials';
export const SPOTIFY_SEARCH_ENDPOINT = '/search';
export const SPOTIFY_SEARCH_QUERY_ARTIST = 'artist:';
export const SPOTIFY_SEARCH_QUERY_TRACK = 'track:';

export const spotifyConfig = {
  clientId: process.env.SPOTIFY_CLIENT_ID ?? MOCK_CLIENT_ID,
  clientSecret: process.env.SPOTIFY_CLIENT_SECRET ?? MOCK_CLIENT_SECRET,
  tokenUrl: SPOTIFY_TOKEN_URL,
  apiBaseUrl: SPOTIFY_API_BASE_URL
};
