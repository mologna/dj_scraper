import { InputError } from '@src/errors/inputError';
import { getArgs } from '@src/args';

jest.mock('@src/utils', () => ({
  ensureDirectory: jest.fn(),
  keyInSelectWithExitOnEmpty: jest.fn(),
  uppercaseFirst: (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
}));

const { ensureDirectory, keyInSelectWithExitOnEmpty } =
  require('@src/utils') as {
    ensureDirectory: jest.Mock;
    keyInSelectWithExitOnEmpty: jest.Mock;
  };

jest.mock('readline-sync', () => ({
  questionPath: jest.fn()
}));

const questionPath = require('readline-sync').questionPath as jest.Mock;

const SOURCE_BEATPORT = 'beatport';
const SOURCE_TRAXSOURCE = 'traxsource';
const OUTPUT_CONSOLE = 'console';
const OUTPUT_FILE = 'file';
const DEFAULT_OUTPUT_DIR = './output';
const CUSTOM_DIR = './custom-output';

describe('Args', () => {
  describe('getArgs', () => {
    const originalArgv = process.argv;

    beforeEach(() => {
      jest.clearAllMocks();
      process.argv = [originalArgv[0], originalArgv[1]];
    });

    afterAll(() => {
      process.argv = originalArgv;
    });

    describe('CLI mode', () => {
      it('returns parsed args when all options provided', () => {
        process.argv = ['node', 'script', '-s', SOURCE_BEATPORT, '-o', OUTPUT_FILE, '-d', CUSTOM_DIR];

        const result = getArgs();

        expect(result).toEqual({
          source: SOURCE_BEATPORT,
          outputType: OUTPUT_FILE,
          directory: CUSTOM_DIR
        });
        expect(ensureDirectory).toHaveBeenCalledWith(CUSTOM_DIR);
      });

      it('returns args with default directory when -d omitted', () => {
        process.argv = ['node', 'script', '-s', SOURCE_BEATPORT, '-o', OUTPUT_CONSOLE];

        const result = getArgs();

        expect(result.directory).toBe(DEFAULT_OUTPUT_DIR);
        expect(result.source).toBe(SOURCE_BEATPORT);
        expect(result.outputType).toBe(OUTPUT_CONSOLE);
      });

      it('defaults outputType to console when -o omitted', () => {
        process.argv = ['node', 'script', '-s', SOURCE_TRAXSOURCE];

        const result = getArgs();

        expect(result.outputType).toBe(OUTPUT_CONSOLE);
      });

      it('calls ensureDirectory when output is file', () => {
        process.argv = ['node', 'script', '-s', SOURCE_BEATPORT, '-o', OUTPUT_FILE];

        getArgs();

        expect(ensureDirectory).toHaveBeenCalledWith(DEFAULT_OUTPUT_DIR);
      });

      it('does not call ensureDirectory when output is console', () => {
        process.argv = ['node', 'script', '-s', SOURCE_BEATPORT, '-o', OUTPUT_CONSOLE];

        getArgs();

        expect(ensureDirectory).not.toHaveBeenCalled();
      });

      it('throws InputError when source omitted but other args provided', () => {
        process.argv = ['node', 'script', '-o', OUTPUT_FILE, '-d', CUSTOM_DIR];

        expect(() => getArgs()).toThrow(InputError);
      });
    });

    describe('interactive mode', () => {
      it('returns args from prompts when no CLI args provided', () => {
        keyInSelectWithExitOnEmpty
          .mockReturnValueOnce(0)
          .mockReturnValueOnce(1);
        questionPath.mockReturnValue(CUSTOM_DIR);

        const result = getArgs();

        expect(result.source).toBe(SOURCE_BEATPORT);
        expect(result.outputType).toBe(OUTPUT_FILE);
        expect(result.directory).toBe(CUSTOM_DIR);
        expect(ensureDirectory).toHaveBeenCalledWith(CUSTOM_DIR);
      });

      it('returns empty directory when console output selected', () => {
        keyInSelectWithExitOnEmpty
          .mockReturnValueOnce(1)
          .mockReturnValueOnce(0);

        const result = getArgs();

        expect(result.outputType).toBe(OUTPUT_CONSOLE);
        expect(result.directory).toBe('');
        expect(questionPath).not.toHaveBeenCalled();
      });
    });
  });
});
