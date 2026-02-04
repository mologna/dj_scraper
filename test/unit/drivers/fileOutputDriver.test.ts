import { Genre } from '@src/objects/genre';
import { Site } from '@src/objects/Site';
import { Song } from '@src/objects/song';
import { FileOutputDriver } from '@src/drivers/impl/fileOutputDriver';
import { FileWriter } from '@src/drivers/fileWriter';
import { UserInputProvider } from '@src/drivers/userInputProvider';

const SOURCE_BEATPORT = 'beatport';

describe('Drivers', () => {
  describe('FileOutputDriver', () => {
    it('writes genre songs to file', async () => {
      const mockCrawler = {
        crawl: jest.fn().mockImplementation(async (site: Site) => {
          site.setTopLinks([
            new Genre('All Genres', 'https://beatport.com/top-100')
          ]);
        })
      };

      const mockScraper = {
        scrape: jest.fn().mockResolvedValue([
          new Song('Track One', 'Artist One'),
          new Song('Track Two', 'Artist Two')
        ])
      };

      const mockFileWriter: FileWriter = {
        writeFile: jest.fn()
      };

      const mockDirectoryEnsurer = jest.fn();
      const mockUserInput: UserInputProvider = {
        questionInt: jest.fn(),
        question: jest.fn().mockReturnValue('')
      };

      const driver = new FileOutputDriver(
        SOURCE_BEATPORT,
        mockCrawler,
        mockScraper,
        mockFileWriter,
        mockDirectoryEnsurer,
        mockUserInput
      );

      driver.setOutputDirectory('/tmp/test-output');

      expect(mockDirectoryEnsurer).toHaveBeenCalledWith('/tmp/test-output');

      const consoleSpy = jest.spyOn(console, 'log').mockImplementation();

      await driver.drive();

      expect(mockFileWriter.writeFile).toHaveBeenCalledWith(
        expect.stringContaining('All Genres'),
        expect.stringContaining('Track One')
      );

      consoleSpy.mockRestore();
    });

    it('throws when no genres available and user selects all', async () => {
      const mockCrawler = {
        crawl: jest.fn().mockImplementation(async (site: Site) => {
          site.setTopLinks([]);
        })
      };

      const mockScraper = {
        scrape: jest.fn().mockResolvedValue([])
      };

      const mockUserInput: UserInputProvider = {
        questionInt: jest.fn(),
        question: jest.fn().mockReturnValue('')
      };

      const driver = new FileOutputDriver(
        SOURCE_BEATPORT,
        mockCrawler,
        mockScraper,
        { writeFile: jest.fn() },
        jest.fn(),
        mockUserInput
      );

      const consoleSpy = jest.spyOn(console, 'log').mockImplementation();

      await expect(driver.drive()).rejects.toThrow('User must select a valid genre');

      consoleSpy.mockRestore();
    });
  });
});
