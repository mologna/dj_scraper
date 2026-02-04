import { Genre } from '@src/objects/genre';
import { Site } from '@src/objects/Site';
import { Song } from '@src/objects/song';
import { BaseOutputDriver } from '@src/drivers/impl/baseOutputDriver';
import { Source } from '@src/types/source';

const SOURCE_BEATPORT = 'beatport';

class TestOutputDriver extends BaseOutputDriver {
  private outputCalls: Genre[] = [];
  private readonly returnAllGenres: boolean;

  constructor(
    source: Source,
    crawler?: { crawl(site: Site): Promise<void> },
    scraper?: { scrape(url: string): Promise<Song[]> },
    returnAllGenres = false
  ) {
    super(source, crawler, scraper);
    this.returnAllGenres = returnAllGenres;
  }

  protected output(genre: Genre): void {
    this.outputCalls.push(genre);
  }

  protected getUserDownloadOptions(): Genre[] {
    const links = this.site.getTopLinks();
    return this.returnAllGenres ? links : links.slice(0, 1);
  }

  protected validateUserDownloadOptions(_genres: Genre[]): void {}

  getOutputCalls(): Genre[] {
    return this.outputCalls;
  }
}

describe('Drivers', () => {
  describe('BaseOutputDriver', () => {
    it('crawls site, scrapes genres, and outputs results', async () => {
      const mockCrawler = {
        crawl: jest.fn().mockImplementation(async (site: Site) => {
          site.setTopLinks([
            new Genre('All Genres', 'https://beatport.com/top-100'),
            new Genre('House', 'https://beatport.com/genre/house/top-100')
          ]);
        })
      };

      const mockScraper = {
        scrape: jest.fn().mockResolvedValue([
          new Song('Track One', 'Artist One'),
          new Song('Track Two', 'Artist Two')
        ])
      };

      const driver = new TestOutputDriver(SOURCE_BEATPORT, mockCrawler, mockScraper);

      const consoleSpy = jest.spyOn(console, 'log').mockImplementation();

      await driver.drive();

      expect(mockCrawler.crawl).toHaveBeenCalledWith(driver['site']);
      expect(mockScraper.scrape).toHaveBeenCalledWith(
        'https://beatport.com/top-100'
      );
      expect(driver.getOutputCalls()).toHaveLength(1);
      expect(driver.getOutputCalls()[0].getSongs()).toHaveLength(2);

      consoleSpy.mockRestore();
    });

    it('filters out genres with no songs from output', async () => {
      const mockCrawler = {
        crawl: jest.fn().mockImplementation(async (site: Site) => {
          site.setTopLinks([
            new Genre('With Songs', 'https://example.com/with'),
            new Genre('Empty', 'https://example.com/empty')
          ]);
        })
      };

      const mockScraper = {
        scrape: jest.fn()
          .mockResolvedValueOnce([new Song('A', 'B')])
          .mockResolvedValueOnce([])
      };

      const driver = new TestOutputDriver(
        SOURCE_BEATPORT,
        mockCrawler,
        mockScraper,
        true
      );

      const consoleSpy = jest.spyOn(console, 'log').mockImplementation();

      await driver.drive();

      expect(driver.getOutputCalls()).toHaveLength(1);
      expect(driver.getOutputCalls()[0].getGenre()).toBe('With Songs');

      consoleSpy.mockRestore();
    });
  });
});
