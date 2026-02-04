/**
 * Types for Spotify Web API responses.
 * See: https://developer.spotify.com/documentation/web-api/reference/search
 */

export interface SpotifyArtist {
  id: string;
  name: string;
  type: string;
  uri: string;
}

export interface SpotifyTrack {
  id: string;
  name: string;
  uri: string;
  artists: SpotifyArtist[];
  album: {
    id: string;
    name: string;
    images: Array<{ url: string; height: number | null; width: number | null }>;
  };
  duration_ms: number;
  popularity: number;
}

export interface SpotifyPagingObject<T> {
  href: string;
  limit: number;
  next: string | null;
  offset: number;
  previous: string | null;
  total: number;
  items: T[];
}

export interface SpotifySearchTracksResponse {
  tracks: SpotifyPagingObject<SpotifyTrack>;
}

export interface SpotifySearchOptions {
  type?: 'track' | 'album' | 'artist' | 'playlist';
  limit?: number;
  offset?: number;
  market?: string;
}
