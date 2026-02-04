import { Crawler } from '@src/crawler';
import { Site } from '@src/objects/Site';
import { PageLoader } from '@src/crawler/pageLoader';

const SOURCE_BEATPORT = 'beatport';
const MOCK_HTML = `
<!DOCTYPE html>
<html>
<body>
  <a role="menuitem" href="/genre/house">House</a>
  <a role="menuitem" href="/genre/techno">Techno</a>
</body>
</html>
`;

const BEATPORT_URL = 'https://beatport.com';

describe('Crawler', () => {
  describe('crawl', () => {
    it('loads HTML, executes strategy, and closes page loader', async () => {
      const mockPageLoader: PageLoader = {
        loadPageHtml: jest.fn().mockResolvedValue(MOCK_HTML),
        close: jest.fn().mockResolvedValue(undefined)
      };

      const site = new Site(SOURCE_BEATPORT);
      const crawler = new Crawler(mockPageLoader);

      await crawler.crawl(site);

      expect(mockPageLoader.loadPageHtml).toHaveBeenCalledWith(BEATPORT_URL);
      expect(mockPageLoader.close).toHaveBeenCalled();
    });

    it('calls close even when loadPageHtml throws', async () => {
      const mockPageLoader: PageLoader = {
        loadPageHtml: jest.fn().mockRejectedValue(new Error('Network error')),
        close: jest.fn().mockResolvedValue(undefined)
      };

      const site = new Site(SOURCE_BEATPORT);
      const crawler = new Crawler(mockPageLoader);

      await expect(crawler.crawl(site)).rejects.toThrow('Network error');
      expect(mockPageLoader.close).toHaveBeenCalled();
    });

    it('populates site with genres from parsed HTML', async () => {
      const mockPageLoader: PageLoader = {
        loadPageHtml: jest.fn().mockResolvedValue(MOCK_HTML),
        close: jest.fn().mockResolvedValue(undefined)
      };

      const site = new Site(SOURCE_BEATPORT);
      const crawler = new Crawler(mockPageLoader);

      await crawler.crawl(site);

      const topLinks = site.getTopLinks();
      expect(topLinks.length).toBe(3);
      expect(topLinks[0].getGenre()).toBe('All Genres');
      expect(topLinks[1].getGenre()).toBe('House');
      expect(topLinks[2].getGenre()).toBe('Techno');
    });
  });
});
