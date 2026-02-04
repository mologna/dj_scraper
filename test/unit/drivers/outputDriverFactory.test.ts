import { Args } from '@src/args';
import { createOutputDriver } from '@src/drivers';
import { ConsoleOutputDriver } from '@src/drivers/impl/consoleOutputDriver';
import { FileOutputDriver } from '@src/drivers/impl/fileOutputDriver';

const SOURCE_BEATPORT = 'beatport';
const OUTPUT_TYPE_CONSOLE = 'console';
const OUTPUT_TYPE_FILE = 'file';

describe('Drivers', () => {
  describe('createOutputDriver', () => {
    it('returns ConsoleOutputDriver for console output type', () => {
      const args: Args = {
        source: SOURCE_BEATPORT,
        outputType: OUTPUT_TYPE_CONSOLE,
        directory: ''
      };

      const driver = createOutputDriver(args);

      expect(driver).toBeInstanceOf(ConsoleOutputDriver);
      expect(driver.drive).toBeDefined();
    });

    it('returns FileOutputDriver for file output type', () => {
      const args: Args = {
        source: SOURCE_BEATPORT,
        outputType: OUTPUT_TYPE_FILE,
        directory: './output'
      };

      const driver = createOutputDriver(args);

      expect(driver).toBeInstanceOf(FileOutputDriver);
      expect(driver.drive).toBeDefined();
    });

    it('throws for unknown output type', () => {
      const args = {
        source: SOURCE_BEATPORT,
        outputType: 'unknown',
        directory: ''
      } as Args;

      expect(() => createOutputDriver(args)).toThrow('Unknown output type');
    });
  });
});
