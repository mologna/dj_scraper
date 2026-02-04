import { Genre } from '@src/objects/genre';
import { Site } from '@src/objects/Site';
import { Song } from '@src/objects/song';
import { ConsoleOutputDriver } from '@src/drivers/impl/consoleOutputDriver';
import { UserInputProvider } from '@src/drivers/userInputProvider';

const SOURCE_BEATPORT = 'beatport';

describe('Drivers', () => {
  describe('ConsoleOutputDriver', () => {
    it('outputs genre songs to console', async () => {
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

      const mockUserInput: UserInputProvider = {
        questionInt: jest.fn().mockReturnValue(1),
        question: jest.fn()
      };

      const driver = new ConsoleOutputDriver(
        SOURCE_BEATPORT,
        mockCrawler,
        mockScraper,
        mockUserInput
      );

      const consoleSpy = jest.spyOn(console, 'log').mockImplementation();

      await driver.drive();

      expect(mockUserInput.questionInt).toHaveBeenCalled();
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('Track One')
      );
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('Artist One')
      );

      consoleSpy.mockRestore();
    });
  });
});
