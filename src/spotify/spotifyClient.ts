import { NetworkError } from '../errors';
import { spotifyConfig } from './config';
import type {
  SpotifySearchOptions,
  SpotifySearchTracksResponse
} from './types';

interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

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
    const bufferSeconds = 60;

    if (this.accessToken && this.tokenExpiresAt > now + bufferSeconds * 1000) {
      return this.accessToken;
    }

    const credentials = Buffer.from(
      `${spotifyConfig.clientId}:${spotifyConfig.clientSecret}`
    ).toString('base64');

    const response = await fetch(spotifyConfig.tokenUrl, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: 'grant_type=client_credentials'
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
        'Content-Type': 'application/json'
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

    return this.request<SpotifySearchTracksResponse>('/search', params);
  }

  /**
   * Convenience method to search for a track by artist and title.
   * Useful for matching scraped tracks to Spotify.
   */
  async searchTrack(artist: string, title: string): Promise<SpotifySearchTracksResponse> {
    const query = `artist:${artist} track:${title}`;
    return this.searchTracks(query, { limit: 10 });
  }
}
