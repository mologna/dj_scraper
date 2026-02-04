import { NetworkError } from '@src/errors';
import { fetchWebpage } from '@src/utils/fetchUtils';

const TEST_URL = 'https://example.com';
const MOCK_HTML = '<html>content</html>';
const ACCEPT_HTML = 'text/html';

describe('Utils', () => {
  describe('fetchUtils', () => {
    const originalFetch = global.fetch;

    beforeEach(() => {
      jest.resetAllMocks();
      global.fetch = jest.fn();
    });

    afterAll(() => {
      global.fetch = originalFetch;
    });

    describe('fetchWebpage', () => {
      it('returns page text on success', async () => {
        (global.fetch as jest.Mock).mockResolvedValue({
          ok: true,
          text: () => Promise.resolve(MOCK_HTML)
        });

        const result = await fetchWebpage(TEST_URL);

        expect(result).toBe(MOCK_HTML);
        expect(global.fetch).toHaveBeenCalledWith(
          TEST_URL,
          expect.objectContaining({
            headers: { Accept: ACCEPT_HTML }
          })
        );
      });

      it('throws NetworkError when response is not ok', async () => {
        const res = new Response(null, {
          status: 404,
          statusText: 'Not Found'
        });
        Object.defineProperty(res, 'url', { value: TEST_URL });
        (global.fetch as jest.Mock).mockResolvedValue(res);

        await expect(fetchWebpage(TEST_URL)).rejects.toThrow(NetworkError);
      });
    });
  });
});
