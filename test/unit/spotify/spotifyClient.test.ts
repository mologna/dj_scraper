import { NetworkError } from '@src/errors';
import { SpotifyClient } from '@src/spotify/spotifyClient';

const mockTokenResponse = {
  access_token: 'test_access_token',
  token_type: 'bearer',
  expires_in: 3600
};

const mockSearchResponse = {
  tracks: {
    href: 'https://api.spotify.com/v1/search',
    limit: 20,
    next: null,
    offset: 0,
    previous: null,
    total: 1,
    items: [
      {
        id: 'track-1',
        name: 'Test Track',
        uri: 'spotify:track:track-1',
        artists: [{ id: 'artist-1', name: 'Test Artist', type: 'artist', uri: 'spotify:artist:artist-1' }],
        album: {
          id: 'album-1',
          name: 'Test Album',
          images: [{ url: 'https://example.com/image.jpg', height: 300, width: 300 }]
        },
        duration_ms: 240000,
        popularity: 50
      }
    ]
  }
};

describe('SpotifyClient', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    jest.resetAllMocks();
    global.fetch = jest.fn();
  });

  afterAll(() => {
    global.fetch = originalFetch;
  });

  describe('searchTracks', () => {
    beforeEach(() => {
      (global.fetch as jest.Mock)
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockTokenResponse)
        })
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockSearchResponse)
        });
    });

    it('fetches token and returns search results', async () => {
      const client = new SpotifyClient();
      const result = await client.searchTracks('artist:Test track:Song');

      expect(result).toEqual(mockSearchResponse);
      expect(result.tracks.items).toHaveLength(1);
      expect(result.tracks.items[0].name).toBe('Test Track');
    });

    it('passes query and default options to API', async () => {
      const client = new SpotifyClient();
      await client.searchTracks('artist:Daft Punk track:Get Lucky');

      const searchCall = (global.fetch as jest.Mock).mock.calls[1];
      const searchUrl = new URL(searchCall[0]);
      expect(searchUrl.searchParams.get('q')).toBe('artist:Daft Punk track:Get Lucky');
      expect(searchUrl.searchParams.get('type')).toBe('track');
      expect(searchUrl.searchParams.get('limit')).toBe('20');
      expect(searchUrl.searchParams.get('offset')).toBe('0');
    });

    it('includes market when provided', async () => {
      const client = new SpotifyClient();
      await client.searchTracks('test query', { market: 'US' });

      const searchCall = (global.fetch as jest.Mock).mock.calls[1];
      const searchUrl = searchCall[0];
      expect(searchUrl).toContain('market=US');
    });

    it('includes custom limit and offset', async () => {
      const client = new SpotifyClient();
      await client.searchTracks('test', { limit: 5, offset: 10 });

      const searchCall = (global.fetch as jest.Mock).mock.calls[1];
      const searchUrl = searchCall[0];
      expect(searchUrl).toContain('limit=5');
      expect(searchUrl).toContain('offset=10');
    });

    it('includes custom type when provided', async () => {
      const client = new SpotifyClient();
      await client.searchTracks('test', { type: 'album' });

      const searchCall = (global.fetch as jest.Mock).mock.calls[1];
      const searchUrl = searchCall[0];
      expect(searchUrl).toContain('type=album');
    });
  });

  describe('searchTrack', () => {
    beforeEach(() => {
      (global.fetch as jest.Mock)
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockTokenResponse)
        })
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockSearchResponse)
        });
    });

    it('builds query from artist and title', async () => {
      const client = new SpotifyClient();
      await client.searchTrack('Radiohead', 'Creep');

      const searchCall = (global.fetch as jest.Mock).mock.calls[1];
      const searchUrl = new URL(searchCall[0]);
      expect(searchUrl.searchParams.get('q')).toBe('artist:Radiohead track:Creep');
    });

    it('passes limit 10 to searchTracks', async () => {
      const client = new SpotifyClient();
      await client.searchTrack('Artist', 'Title');

      const searchCall = (global.fetch as jest.Mock).mock.calls[1];
      const searchUrl = searchCall[0];
      expect(searchUrl).toContain('limit=10');
    });

    it('returns search results', async () => {
      const client = new SpotifyClient();
      const result = await client.searchTrack('Test', 'Track');

      expect(result).toEqual(mockSearchResponse);
    });
  });

  describe('authentication', () => {
    it('caches token and reuses for subsequent requests', async () => {
      (global.fetch as jest.Mock)
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockTokenResponse)
        })
        .mockResolvedValue({
          ok: true,
          json: () => Promise.resolve(mockSearchResponse)
        });

      const client = new SpotifyClient();
      await client.searchTracks('first');
      await client.searchTracks('second');

      expect(global.fetch).toHaveBeenCalledTimes(3);
      const tokenCalls = (global.fetch as jest.Mock).mock.calls.filter(
        (call: [string]) => call[0].includes('/api/token')
      );
      expect(tokenCalls).toHaveLength(1);
    });

    it('throws NetworkError when token request fails', async () => {
      const failedResponse = new Response(null, {
        status: 400,
        statusText: 'Bad Request'
      });
      Object.defineProperty(failedResponse, 'url', {
        value: 'https://accounts.spotify.com/api/token'
      });
      (global.fetch as jest.Mock).mockResolvedValue(failedResponse);

      const client = new SpotifyClient();

      await expect(client.searchTracks('test')).rejects.toThrow(NetworkError);
      await expect(client.searchTracks('test')).rejects.toThrow(/400/);
    });

    it('refreshes token when expired', async () => {
      const shortLivedToken = { ...mockTokenResponse, expires_in: 30 };
      (global.fetch as jest.Mock)
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(shortLivedToken)
        })
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockSearchResponse)
        })
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve({ ...mockTokenResponse, access_token: 'new_token' })
        })
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockSearchResponse)
        });

      const client = new SpotifyClient();
      await client.searchTracks('first');
      await client.searchTracks('second');

      const tokenCalls = (global.fetch as jest.Mock).mock.calls.filter(
        (call: [string]) => call[0].includes('/api/token')
      );
      expect(tokenCalls).toHaveLength(2);
    });

    it('throws NetworkError when API request fails', async () => {
      const failedResponse = new Response(null, {
        status: 429,
        statusText: 'Too Many Requests'
      });
      Object.defineProperty(failedResponse, 'url', {
        value: 'https://api.spotify.com/v1/search'
      });
      const tokenResponse = {
        ok: true,
        json: () => Promise.resolve(mockTokenResponse)
      };
      (global.fetch as jest.Mock).mockImplementation((url: string) => {
        if (url.includes('/api/token')) {
          return Promise.resolve(tokenResponse);
        }
        return Promise.resolve(failedResponse);
      });

      const client = new SpotifyClient();

      await expect(client.searchTracks('test')).rejects.toThrow(NetworkError);
      await expect(client.searchTracks('test')).rejects.toThrow(/429/);
    });
  });
});
