import { JSDOM } from 'jsdom';
import { Scraper, DocumentLoader } from '@src/scraper';

const SOURCE_BEATPORT = 'beatport';
const TEST_URL = 'https://beatport.com/top-100';
const MOCK_HTML = `
<!DOCTYPE html>
<html>
<body>
  <div class="cell title">
    <div><span>Track Title</span><span>Artist Name</span></div>
  </div>
</body>
</html>
`;

describe('Scraper', () => {
  describe('scrape', () => {
    it('loads document, executes strategy, and returns songs', async () => {
      const mockDocumentLoader: DocumentLoader = {
        loadDocument: jest.fn().mockResolvedValue(
          new JSDOM(MOCK_HTML).window.document
        )
      };

      const scraper = new Scraper(SOURCE_BEATPORT, mockDocumentLoader);

      const songs = await scraper.scrape(TEST_URL);

      expect(mockDocumentLoader.loadDocument).toHaveBeenCalledWith(TEST_URL);
      expect(songs).toHaveLength(1);
      expect(songs[0].getTitle()).toBe('Track Title');
      expect(songs[0].getArtist()).toBe('Artist Name');
    });

    it('propagates errors from document loader', async () => {
      const mockDocumentLoader: DocumentLoader = {
        loadDocument: jest.fn().mockRejectedValue(new Error('Network error'))
      };

      const scraper = new Scraper(SOURCE_BEATPORT, mockDocumentLoader);

      await expect(scraper.scrape(TEST_URL)).rejects.toThrow('Network error');
    });
  });
});
