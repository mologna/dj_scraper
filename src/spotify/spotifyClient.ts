import { CONTENT_TYPE_FORM_URLENCODED, CONTENT_TYPE_JSON } from '../constants';
import { NetworkError } from '../errors';
import { spotifyConfig, SPOTIFY_GRANT_TYPE, SPOTIFY_SEARCH_ENDPOINT, SPOTIFY_SEARCH_QUERY_ARTIST, SPOTIFY_SEARCH_QUERY_TRACK } from './config';
import type {
  SpotifySearchOptions,
  SpotifySearchTracksResponse
} from './types';

interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

const TOKEN_BUFFER_SECONDS = 60;

/**
 * Spotify Web API client using the Client Credentials flow.
 * Supports server-to-server authentication for endpoints that do not require user context.
 */
export class SpotifyClient {
  private accessToken: string | null = null;
  private tokenExpiresAt: number = 0;

  /**
   * Obtains an access token using the Client Credentials flow.
   * Tokens are cached and automatically refreshed when expired.
   */
  private async getAccessToken(): Promise<string> {
    const now = Date.now();

    if (this.accessToken && this.tokenExpiresAt > now + TOKEN_BUFFER_SECONDS * 1000) {
      return this.accessToken;
    }

    const credentials = Buffer.from(
      `${spotifyConfig.clientId}:${spotifyConfig.clientSecret}`
    ).toString('base64');

    const response = await fetch(spotifyConfig.tokenUrl, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${credentials}`,
        'Content-Type': CONTENT_TYPE_FORM_URLENCODED
      },
      body: `grant_type=${SPOTIFY_GRANT_TYPE}`
    });

    if (!response.ok) {
      throw new NetworkError(response);
    }

    const data = (await response.json()) as TokenResponse;
    this.accessToken = data.access_token;
    this.tokenExpiresAt = now + data.expires_in * 1000;

    return this.accessToken;
  }

  /**
   * Performs an authenticated GET request to the Spotify API.
   */
  private async request<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
    const token = await this.getAccessToken();
    const url = new URL(`${spotifyConfig.apiBaseUrl}${endpoint}`);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.set(key, value);
      });
    }

    const response = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': CONTENT_TYPE_JSON
      }
    });

    if (!response.ok) {
      throw new NetworkError(response);
    }

    return response.json() as Promise<T>;
  }

  /**
   * Search the Spotify catalog for tracks matching a query.
   * @param query - Search query (e.g. "artist:Radiohead track:Creep")
   * @param options - Optional search parameters
   * @returns Search results for tracks
   */
  async searchTracks(
    query: string,
    options: SpotifySearchOptions = {}
  ): Promise<SpotifySearchTracksResponse> {
    const { type = 'track', limit = 20, offset = 0, market } = options;

    const params: Record<string, string> = {
      q: query,
      type,
      limit: String(limit),
      offset: String(offset)
    };

    if (market) {
      params.market = market;
    }

    return this.request<SpotifySearchTracksResponse>(SPOTIFY_SEARCH_ENDPOINT, params);
  }

  /**
   * Convenience method to search for a track by artist and title.
   * Useful for matching scraped tracks to Spotify.
   */
  async searchTrack(artist: string, title: string): Promise<SpotifySearchTracksResponse> {
    const query = `${SPOTIFY_SEARCH_QUERY_ARTIST}${artist} ${SPOTIFY_SEARCH_QUERY_TRACK}${title}`;
    return this.searchTracks(query, { limit: 10 });
  }
}
